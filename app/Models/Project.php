<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class Project extends Model
{
    protected $fillable = [
        'name',
        'slug',
        'desc',
        'category',
        'tech',
        'github_url',
        'thumbnail',
    ];

    public function images()
    {
        return $this->hasMany(ProjectImage::class);
    }

protected $casts = [
    'image_path' => 'array',
];

}