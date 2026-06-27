<?php

namespace Database\Seeders;

use Illuminate\Database\Seeder;
use App\Models\StoryTemplate;
use App\Models\TemplateScene; // <-- use your actual Scene model name

class StoryTemplateBook2Seeder extends Seeder
{
    public function run(): void
    {
        $template = StoryTemplate::create([
            'title' => 'Football',
            'description' => 'Ahmad loved football more than anything in the world',
            'cover_image' => 'templates/book_2/cover.jpg',
            'price' => 14.99,
        ]);

        // Create scenes (adjust count to your real number of pages)
        $scenes = [];
        for ($i = 1; $i <= 10; $i++) {
            $num = str_pad((string)$i, 2, '0', STR_PAD_LEFT);
            $scenes[] = [
                'story_template_id' => $template->id,
                'image_path' => "templates/book_2/scene_{$num}.png",
                'sequence_order' => $i,
            ];
        }

        TemplateScene::insert($scenes);
    }
}
