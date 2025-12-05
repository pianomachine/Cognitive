<?php

namespace App\Http\Controllers;

use App\Models\Quest;
use Illuminate\Http\Request;
use Illuminate\Http\JsonResponse;

class QuestController extends Controller
{
    public function store(Request $request): JsonResponse
    {
        $validated = $request->validate([
            'title' => 'required|string|max:255',
            'objective' => 'nullable|string',
            'parent_id' => 'nullable|exists:quests,id',
        ]);

        $quest = Quest::create([
            'user_id' => auth()->id(),
            'title' => $validated['title'],
            'objective' => $validated['objective'] ?? '',
            'status' => 'active',
            'parent_id' => $validated['parent_id'] ?? null,
            'definition_items' => [],
            'collection_items' => [],
            'hypothesis_items' => [],
        ]);

        return response()->json([
            'id' => $quest->id,
            'title' => $quest->title,
            'objective' => $quest->objective,
            'status' => $quest->status,
            'parentId' => $quest->parent_id,
            'definitionItems' => [],
            'collectionItems' => [],
            'hypothesisItems' => [],
            'createdAt' => $quest->created_at->toISOString(),
            'updatedAt' => $quest->updated_at->toISOString(),
        ]);
    }

    public function update(Request $request, Quest $quest): JsonResponse
    {
        if ($quest->user_id !== auth()->id()) {
            abort(403);
        }

        $validated = $request->validate([
            'title' => 'sometimes|string|max:255',
            'objective' => 'sometimes|nullable|string',
            'status' => 'sometimes|in:active,completed',
            'definition_items' => 'sometimes|array',
            'collection_items' => 'sometimes|array',
            'hypothesis_items' => 'sometimes|array',
        ]);

        $quest->update($validated);

        return response()->json([
            'id' => $quest->id,
            'title' => $quest->title,
            'objective' => $quest->objective,
            'status' => $quest->status,
            'parentId' => $quest->parent_id,
            'definitionItems' => $quest->definition_items,
            'collectionItems' => $quest->collection_items,
            'hypothesisItems' => $quest->hypothesis_items,
            'createdAt' => $quest->created_at->toISOString(),
            'updatedAt' => $quest->updated_at->toISOString(),
        ]);
    }

    public function destroy(Quest $quest): JsonResponse
    {
        if ($quest->user_id !== auth()->id()) {
            abort(403);
        }

        $quest->delete();

        return response()->json(['success' => true]);
    }
}
