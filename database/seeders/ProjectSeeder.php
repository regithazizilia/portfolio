<?php

namespace Database\Seeders;

use Illuminate\Database\Console\Seeds\WithoutModelEvents;
use Illuminate\Database\Seeder;
use App\Models\Project;
use Illuminate\Support\Str;

class ProjectSeeder extends Seeder
{
    use WithoutModelEvents;

    /**
     * Seed the application's database.
     */
    public function run(): void
    {
        Project::create([
            'name' => 'Aplikasi Penilaian Kinerja',
            'slug' => Str::slug('Aplikasi Penilaian Kinerja'),
            'desc' => 'Sistem penilaian kinerja karyawan berbasis Laravel dan Vue.',
            'category' => 'web',
            'tech' => 'Laravel, Vue, Tailwind',
            'github_url' => 'https://github.com/username/project',
            'thumbnail' => null
        ]);
    }
}