<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    /**
     * Run the migrations.
     */
    public function up(): void
{
    Schema::create('cart_items', function (Blueprint $table) {
        $table->id();
        $table->foreignId('cart_id')->constrained('carts')->cascadeOnDelete();

        // your stories table uses story_id
        $table->unsignedBigInteger('story_id');
        $table->foreign('story_id')->references('story_id')->on('stories')->cascadeOnDelete();

        $table->unsignedInteger('quantity')->default(1);
        $table->json('customization')->nullable();

        // used to merge “same story + same customization”
        $table->string('customization_hash', 64)->default('');

        $table->timestamps();

        $table->unique(['cart_id', 'story_id', 'customization_hash']);
    });
}


    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        Schema::dropIfExists('cart_items');
    }
};
