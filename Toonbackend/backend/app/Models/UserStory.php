<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;
use App\Models\UserScene; // Explicitly importing the related model

class UserStory extends Model
{
    use HasFactory;
    
    protected $guarded = [];

    public function scenes()
    {
        return $this->hasMany(UserScene::class, 'user_story_id')->orderBy('sequence_order');
    }
    
    // Optional: Relation back to the template
    public function template()
    {
        return $this->belongsTo(StoryTemplate::class, 'story_template_id');
    }
}
