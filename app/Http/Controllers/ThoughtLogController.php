<?php

namespace App\Http\Controllers;

use App\Models\KnowledgeAsset;
use App\Models\Quest;
use App\Models\ThoughtLog;
use Illuminate\Http\Request;
use Illuminate\Http\JsonResponse;

class ThoughtLogController extends Controller
{
    public function store(Request $request): JsonResponse
    {
        $validated = $request->validate([
            'content' => 'required|string',
            'type' => 'required|in:success,failure',
            'analysis' => 'nullable|string',
            'outcome' => 'required|string',
            'tags' => 'nullable|array',
            'linked_quest_id' => 'nullable|exists:quests,id',
            'linked_item_id' => 'nullable|string',
        ]);

        $log = ThoughtLog::create([
            'user_id' => auth()->id(),
            'content' => $validated['content'],
            'type' => $validated['type'],
            'analysis' => $validated['analysis'] ?? '',
            'outcome' => $validated['outcome'],
            'tags' => $validated['tags'] ?? [],
            'linked_quest_id' => $validated['linked_quest_id'] ?? null,
            'linked_item_id' => $validated['linked_item_id'] ?? null,
        ]);

        // Auto-create knowledge asset
        $category = $validated['type'] === 'success' ? 'reproducibility' : 'hypothesis';
        $titlePrefix = $validated['type'] === 'success' ? 'reproducibility' : 'issue';

        $questTitle = null;
        $itemContent = null;
        if ($validated['linked_quest_id'] ?? null) {
            $quest = Quest::find($validated['linked_quest_id']);
            if ($quest) {
                $questTitle = $quest->title;
                $items = $quest->hypothesis_items ?? [];
                foreach ($items as $item) {
                    if (($item['id'] ?? null) === ($validated['linked_item_id'] ?? '')) {
                        $itemContent = $item['content'] ?? null;
                        break;
                    }
                }
            }
        }

        $relatedInfo = $questTitle
            ? "Quest: {$questTitle}" . ($itemContent ? " / Hyp: {$itemContent}" : '')
            : 'N/A';

        $asset = KnowledgeAsset::create([
            'user_id' => auth()->id(),
            'title' => "[{$titlePrefix}] {$validated['content']}",
            'content' => "[Analysis] " . ($validated['analysis'] ?? '') .
                "\n[" . ($validated['type'] === 'success' ? 'Rule' : 'Hypothesis') . "] " . $validated['outcome'] .
                "\n\n[Related to]: {$relatedInfo}",
            'category' => $category,
            'related_tags' => $validated['tags'] ?? [],
        ]);

        return response()->json([
            'log' => [
                'id' => $log->id,
                'date' => $log->created_at->format('Y/m/d H:i'),
                'content' => $log->content,
                'type' => $log->type,
                'analysis' => $log->analysis,
                'outcome' => $log->outcome,
                'tags' => $log->tags,
                'linkedQuestId' => $log->linked_quest_id,
                'linkedItemId' => $log->linked_item_id,
                'createdAt' => $log->created_at->toISOString(),
                'updatedAt' => $log->updated_at->toISOString(),
            ],
            'asset' => [
                'id' => $asset->id,
                'title' => $asset->title,
                'content' => $asset->content,
                'category' => $asset->category,
                'relatedTags' => $asset->related_tags,
                'createdAt' => $asset->created_at->toISOString(),
                'updatedAt' => $asset->updated_at->toISOString(),
            ],
        ]);
    }

    public function destroy(ThoughtLog $thoughtLog): JsonResponse
    {
        if ($thoughtLog->user_id !== auth()->id()) {
            abort(403);
        }

        $thoughtLog->delete();

        return response()->json(['success' => true]);
    }
}
