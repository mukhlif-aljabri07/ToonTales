<?php

namespace Database\Seeders;

use Illuminate\Database\Seeder;
use Illuminate\Support\Facades\DB;
use App\Models\StoryTemplate;
use App\Models\TemplateScene;

class StoryTemplateSeeder extends Seeder
{
    public function run(): void
    {
        // 1. Create the Book Template
        $book = StoryTemplate::create([
            'title' => 'The Space Explorer',
            'description' => 'A thrilling journey through the stars where your child becomes the captain of a spaceship!',
            'cover_image' => 'templates/book_1/cover.jpg', // Ensure this file exists in storage/app/public/
            'price' => 14.99,
        ]);

        echo "Created Book: " . $book->title . "\n";

        // 2. Create the 10 Scenes for this Book
        $scenes = [
            'templates/book_1/scene_01.png',
            'templates/book_1/scene_02.png',
            'templates/book_1/scene_03.png',
            'templates/book_1/scene_04.png',
            'templates/book_1/scene_05.png',
            'templates/book_1/scene_06.png',
            'templates/book_1/scene_07.png',
            'templates/book_1/scene_08.png',
            'templates/book_1/scene_09.png',
            'templates/book_1/scene_10.png',
        ];

        foreach ($scenes as $index => $path) {
            TemplateScene::create([
                'story_template_id' => $book->id,
                'image_path' => $path,
                'sequence_order' => $index + 1, // 1, 2, 3...
            ]);
        }

        echo "Added 10 scenes to the book.\n";
    }
}
