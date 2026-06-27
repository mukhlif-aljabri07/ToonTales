<?php
// database/migrations/xxxx_xx_xx_create_story_tables.php
use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public function up(): void
    {
        // 1. TEMPLATES (The original books available in the store)
        Schema::create('story_templates', function (Blueprint $table) {
            $table->id();
            $table->string('title');
            $table->text('description')->nullable();
            $table->string('cover_image')->nullable(); // Path to cover
            $table->decimal('price', 8, 2)->default(0.00);
            $table->timestamps();
        });

        // 2. TEMPLATE SCENES (The 10 original source images for face-swap)
        Schema::create('template_scenes', function (Blueprint $table) {
            $table->id();
            $table->foreignId('story_template_id')->constrained('story_templates')->onDelete('cascade');
            $table->string('image_path'); // e.g., templates/book_1/scene_1.jpg
            $table->integer('sequence_order')->default(0); // To keep story order (1, 2, 3...)
            $table->timestamps();
        });

        // 3. USER STORIES (The instance created for a specific user)
        Schema::create('user_stories', function (Blueprint $table) {
            $table->id();
            $table->foreignId('user_id')->nullable(); // Nullable for guest users
            $table->foreignId('story_template_id')->constrained('story_templates');
            $table->string('child_name')->nullable();
            $table->string('child_face_path'); // The photo they uploaded
            $table->enum('status', ['pending', 'processing', 'completed', 'failed'])->default('pending');
            $table->timestamps();
        });

        // 4. USER SCENES (The AI-generated results)
        Schema::create('user_scenes', function (Blueprint $table) {
            $table->id();
            $table->foreignId('user_story_id')->constrained('user_stories')->onDelete('cascade');
            $table->string('image_path'); // e.g., stories/user_99/scene_1.jpg
            $table->integer('sequence_order');
            $table->timestamps();
        });
    }

    public function down(): void
    {
        Schema::dropIfExists('user_scenes');
        Schema::dropIfExists('user_stories');
        Schema::dropIfExists('template_scenes');
        Schema::dropIfExists('story_templates');
    }
};
