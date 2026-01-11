<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use Illuminate\Http\Request;
use App\Models\Project;
use Illuminate\Support\Str;

class ProjectController extends Controller
{
    // =========================
    // GET: /api/projects
    // =========================
    public function index()
    {
        $projects = Project::with('images')->latest()->get()->map(function ($project) {
            return [
                'id' => $project->id,
                'name' => $project->name,
                'slug' => $project->slug,
                'desc' => $project->desc,
                'category' => $project->category,
                'tech' => $project->tech,
                'github_url' => $project->github_url,
                'thumbnail' => $project->thumbnail,
                'image_path' => $project->images->pluck('image_path')->toArray(),
            ];
        });

        return response()->json($projects);
    }

    public function show($slug)
    {
        return Project::where('slug', $slug)->firstOrFail();
    }

    // =========================
    // POST: /api/projects
    // =========================
    public function store(Request $request)
    {
        $request->validate([
            'name'        => 'required',
            'desc'        => 'required',
            'category'    => 'required',
            'tech'        => 'required',
            'thumbnail'   => 'required|image',
            'github_url'  => 'nullable|url',
            'image_path'  => 'nullable|array',
        ]);

        // SIMPAN THUMBNAIL
        $thumbnailPath = $request->file('thumbnail')
            ->store('thumbnails', 'public');

        $project = Project::create([
            'name'       => $request->name,
            'slug'       => Str::slug($request->name),
            'desc'       => $request->desc,
            'category'   => $request->category,
            'tech'       => $request->tech,
            'github_url' => $request->github_url,
            // SIMPAN RELATIF (tanpa /storage)
            'thumbnail'  => $thumbnailPath,
            // SIMPAN ARRAY → otomatis jadi JSON karena cast
            'image_path' => $request->image_path,
        ]);

        return response()->json($project, 201);
    }
}
