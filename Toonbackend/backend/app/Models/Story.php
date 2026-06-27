<?php

namespace App\Models;
use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;

class Story extends Model
{
    use HasFactory;
    protected $table = 'stories';

     protected $primaryKey = 'story_id';
    protected $fillable = [
        'user_id',
        'title',
        'description',
        'prompt',
        'full_text',
        'cover_image',
        'is_public',
        'price',
    ];
     public $incrementing = true;
    protected $casts = [
        'is_public' => 'boolean',
        'price' => 'float',
    ];
    // إذا كنت تستخدم timestamps
    public $timestamps = true;
   public function scenes()
{
    return $this->hasMany(Scene::class, 'story_id', 'story_id')
                ->orderBy('sequence_order');
}

}
