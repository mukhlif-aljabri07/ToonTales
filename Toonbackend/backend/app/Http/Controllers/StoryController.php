<?php

namespace App\Http\Controllers;

use Illuminate\Http\Request;
use Illuminate\Support\Facades\Http;
use Illuminate\Support\Facades\Storage;
use Illuminate\Support\Facades\Log;
use App\Models\StoryTemplate;
use App\Models\UserStory;
use App\Models\UserScene;

class StoryController extends Controller
{
    // 1. GET /api/stories
    public function index()
    {
        return response()->json(StoryTemplate::all());
    }

    // 2. GET /api/stories/{id}
    public function show($id)
    {
        $template = is_numeric($id)
            ? StoryTemplate::find($id)
            : StoryTemplate::first();

        if (!$template) {
            return response()->json(['error' => 'Book not found'], 404);
        }

        return response()->json($template);
    }

    // 3. POST /api/child-face
    public function uploadChildFace(Request $request)
    {
        $request->validate([
            'image' => 'required|image|max:10240',
        ]);

        // Stored under: storage/app/public/temp/...
        $path = $request->file('image')->store('temp', 'public');

        return response()->json([
            'child_face_path' => $path,
            'public_url'      => asset('storage/' . $path),
        ]);
    }

    // 4. POST /api/stories/{id}/face-swap
    public function generateStory(Request $request, $id)
    {
        set_time_limit(300);

        // Validate input
        $request->validate([
            'child_face_path' => 'required|string',
            'child_name'      => 'nullable|string',
        ]);

        // A. Load template + scenes
        $template = is_numeric($id)
            ? StoryTemplate::with('scenes')->find($id)
            : StoryTemplate::with('scenes')->first();

        if (!$template) {
            return response()->json(['error' => 'Template not found'], 404);
        }

        if (!$template->scenes || $template->scenes->count() === 0) {
            return response()->json(['error' => 'Template has no scenes'], 422);
        }

        // B. Inputs
        $childFacePath = $request->input('child_face_path');
        $childName = $request->input('child_name', 'My Child');

        // Make sure uploaded child exists
        if (!Storage::disk('public')->exists($childFacePath)) {
            return response()->json([
                'error' => 'Child face image not found on public disk',
                'path'  => $childFacePath
            ], 422);
        }

        // C. Create user story
        $userStory = UserStory::create([
            'story_template_id' => $template->id,
            'child_face_path'   => $childFacePath,
            'child_name'        => $childName,
            'status'            => 'processing',
        ]);

        // Absolute path for child face
        $childFaceFullPath = Storage::disk('public')->path($childFacePath);

        // D. Output directory (public disk)
        $outputDir = 'stories/' . $userStory->id; // e.g. stories/25
        Storage::disk('public')->makeDirectory($outputDir);
        $swappedCoverUrl = null;
        $savedScenes = [];

        Log::info("Starting swap for template {$template->id}, userStory {$userStory->id}, scenes {$template->scenes->count()}");
// ---- Swap cover ----
$coverRel = $template->cover_image ?? null;
$coverRel = $coverRel ? preg_replace('#^public/#', '', $coverRel) : null;

if ($coverRel && Storage::disk('public')->exists($coverRel)) {
    $coverFullPath = Storage::disk('public')->path($coverRel);

    $coverResp = Http::timeout(300)
        ->attach('template', file_get_contents($coverFullPath), basename($coverFullPath))
        ->attach('child_face', file_get_contents($childFaceFullPath), basename($childFaceFullPath))
        ->post('http://127.0.0.1:8001/swap');

    if ($coverResp->successful()) {
        $coverData = $coverResp->json();

        if (isset($coverData['swapped_image_base64'])) {
            $coverBytes = base64_decode($coverData['swapped_image_base64']);
            $coverSavePath = $outputDir . '/cover.png';
            Storage::disk('public')->put($coverSavePath, $coverBytes);

            $swappedCoverUrl = asset('storage/' . $coverSavePath);
        } else {
            Log::error("Cover swap missing swapped_image_base64. Body: " . $coverResp->body());
        }
    } else {
        Log::error("Cover swap failed. Status={$coverResp->status()} Body=" . $coverResp->body());
    }
} else {
    Log::error("Cover image missing in public disk: " . ($coverRel ?? 'NULL'));
}

        // E. Loop scenes
        foreach ($template->scenes as $scene) {
            try {
                // Normalize template image path inside public disk
                $relativePath = $scene->image_path ?? '';
                $relativePath = preg_replace('#^public/#', '', $relativePath);

                if (!$relativePath || !Storage::disk('public')->exists($relativePath)) {
                    Log::error("Template scene file missing. SceneID={$scene->id} path={$relativePath}");
                    continue;
                }

                $templateFullPath = Storage::disk('public')->path($relativePath);

                // Call FastAPI
                $response = Http::timeout(300)
                    ->attach('template', file_get_contents($templateFullPath), basename($templateFullPath))
                    ->attach('child_face', file_get_contents($childFaceFullPath), basename($childFaceFullPath))
                    ->post('http://127.0.0.1:8001/swap');

                if (!$response->successful()) {
                    Log::error("FastAPI failed. SceneID={$scene->id} status={$response->status()} body={$response->body()}");
                    continue;
                }

                $data = $response->json();

                if (!isset($data['swapped_image_base64'])) {
                    Log::error("FastAPI response missing swapped_image_base64. SceneID={$scene->id} body={$response->body()}");
                    continue;
                }

                // Save swapped image
                $bytes = base64_decode($data['swapped_image_base64']);
                if ($bytes === false) {
                    Log::error("Base64 decode failed. SceneID={$scene->id}");
                    continue;
                }

                // Use template scene order if you have it; fallback to scene->id
                // Produces: scene_01.png, scene_02.png, ...
                $index = $scene->order ?? $scene->id;
                $filename = 'scene_' . str_pad((string)$index, 2, '0', STR_PAD_LEFT) . '.png';

                $savePath = $outputDir . '/' . $filename; // relative to public disk
                Storage::disk('public')->put($savePath, $bytes);

                // Optional: store a DB record per generated scene
                // (Only if your UserScene model/table is set up for this)
                try {
                    UserScene::create([
                        'user_story_id' => $userStory->id,
                        // adjust column name if different in your table:
                        'story_template_scene_id' => $scene->id,
                        'image_path' => $savePath,
                    ]);
                } catch (\Exception $e) {
                    Log::warning("UserScene create failed (non-fatal). SceneID={$scene->id} error={$e->getMessage()}");
                }

                $publicUrl = asset('storage/' . $savePath);
                $savedScenes[] = $publicUrl;

                Log::info("Saved swapped scene. SceneID={$scene->id} path={$savePath}");
            } catch (\Exception $e) {
                Log::error("Scene processing crash. SceneID={$scene->id} error={$e->getMessage()}");
            }
        }

        $userStory->update([
            'status' => count($savedScenes) > 0 ? 'completed' : 'failed'
        ]);

        return response()->json([
    'message'        => count($savedScenes) > 0 ? 'Story generated successfully' : 'No scenes were generated',
    'story_id'       => $userStory->id,
    'swapped_cover'  => $swappedCoverUrl,
    'swapped_images' => $savedScenes,
]);

    }
}
