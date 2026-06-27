<?php

namespace App\Http\Controllers;

use Illuminate\Http\Request;
use Illuminate\Support\Facades\Storage;

class ChildFaceController extends Controller
{
    public function upload(Request $request)
    {
        $request->validate([
            'child_face' => 'required|image|max:5120' // max 5MB
        ]);

        $file = $request->file('child_face');
        $filename = uniqid('child_') . '.' . $file->getClientOriginalExtension();
        $path = $file->storeAs('child_faces', $filename, 'public');

        return response()->json([
            'message' => 'Child photo uploaded',
            'child_face_path' => $path
        ]);
    }
}
