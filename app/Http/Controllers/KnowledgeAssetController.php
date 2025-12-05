<?php

namespace App\Http\Controllers;

use App\Models\KnowledgeAsset;
use Illuminate\Http\Request;
use Illuminate\Http\JsonResponse;

class KnowledgeAssetController extends Controller
{
    public function store(Request $request): JsonResponse
    {
        $validated = $request->validate([
            'title' => 'required|string|max:255',
            'content' => 'required|string',
            'category' => 'required|in:reproducibility,definition,hypothesis',
            'related_tags' => 'nullable|array',
        ]);

        $asset = KnowledgeAsset::create([
            'user_id' => auth()->id(),
            'title' => $validated['title'],
            'content' => $validated['content'],
            'category' => $validated['category'],
            'related_tags' => $validated['related_tags'] ?? [],
        ]);

        return response()->json([
            'id' => $asset->id,
            'title' => $asset->title,
            'content' => $asset->content,
            'category' => $asset->category,
            'relatedTags' => $asset->related_tags,
            'createdAt' => $asset->created_at->toISOString(),
            'updatedAt' => $asset->updated_at->toISOString(),
        ]);
    }

    public function update(Request $request, KnowledgeAsset $knowledgeAsset): JsonResponse
    {
        if ($knowledgeAsset->user_id !== auth()->id()) {
            abort(403);
        }

        $validated = $request->validate([
            'title' => 'sometimes|string|max:255',
            'content' => 'sometimes|string',
            'category' => 'sometimes|in:reproducibility,definition,hypothesis',
            'related_tags' => 'sometimes|array',
        ]);

        $knowledgeAsset->update($validated);

        return response()->json([
            'id' => $knowledgeAsset->id,
            'title' => $knowledgeAsset->title,
            'content' => $knowledgeAsset->content,
            'category' => $knowledgeAsset->category,
            'relatedTags' => $knowledgeAsset->related_tags,
            'createdAt' => $knowledgeAsset->created_at->toISOString(),
            'updatedAt' => $knowledgeAsset->updated_at->toISOString(),
        ]);
    }

    public function destroy(KnowledgeAsset $knowledgeAsset): JsonResponse
    {
        if ($knowledgeAsset->user_id !== auth()->id()) {
            abort(403);
        }

        $knowledgeAsset->delete();

        return response()->json(['success' => true]);
    }
}
