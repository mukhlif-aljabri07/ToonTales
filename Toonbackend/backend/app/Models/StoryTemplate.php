<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class StoryTemplate extends Model
{
      protected $guarded = [];

    public function scenes()
    {
        return $this->hasMany(TemplateScene::class);
    }
}
