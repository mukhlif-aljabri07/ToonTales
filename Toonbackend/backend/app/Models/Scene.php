<?php

// app/Models/Scene.php
namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class Scene extends Model
{
    protected $primaryKey = 'scene_id';

    public function story()
    {
        return $this->belongsTo(Story::class, 'story_id');
    }

    public function images()
    {
        return $this->hasMany(SceneImage::class, 'scene_id');
    }
}

