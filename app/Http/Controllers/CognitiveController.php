<?php

namespace App\Http\Controllers;

use App\Models\KnowledgeAsset;
use App\Models\Quest;
use App\Models\ThoughtLog;
use Illuminate\Http\Request;
use Inertia\Inertia;

class CognitiveController extends Controller
{
    public function dashboard()
    {
        $user = auth()->user();

        $logs = ThoughtLog::where('user_id', $user->id)
            ->orderBy('created_at', 'desc')
            ->limit(5)
            ->get()
            ->map(fn($l) => $this->transformLog($l));

        $stats = [
            'totalLogs' => ThoughtLog::where('user_id', $user->id)->count(),
            'successCount' => ThoughtLog::where('user_id', $user->id)->where('type', 'success')->count(),
            'failureCount' => ThoughtLog::where('user_id', $user->id)->where('type', 'failure')->count(),
            'assetCount' => KnowledgeAsset::where('user_id', $user->id)->count(),
            'activeQuestCount' => Quest::where('user_id', $user->id)->where('status', 'active')->count(),
        ];

        return Inertia::render('cognitive/dashboard', [
            'recentLogs' => $logs,
            'stats' => $stats,
        ]);
    }

    public function quests()
    {
        $user = auth()->user();

        $quests = Quest::where('user_id', $user->id)
            ->orderBy('created_at', 'desc')
            ->get()
            ->map(fn($q) => $this->transformQuest($q));

        return Inertia::render('cognitive/quests', [
            'quests' => $quests,
        ]);
    }

    public function questDetail(Quest $quest)
    {
        if ($quest->user_id !== auth()->id()) {
            abort(403);
        }

        $logs = ThoughtLog::where('user_id', auth()->id())
            ->where('linked_quest_id', $quest->id)
            ->orderBy('created_at', 'desc')
            ->get()
            ->map(fn($l) => $this->transformLog($l));

        $allQuests = Quest::where('user_id', auth()->id())
            ->get()
            ->map(fn($q) => $this->transformQuest($q));

        return Inertia::render('cognitive/quest-detail', [
            'quest' => $this->transformQuest($quest),
            'relatedLogs' => $logs,
            'allQuests' => $allQuests,
        ]);
    }

    public function logger()
    {
        $user = auth()->user();

        $logs = ThoughtLog::where('user_id', $user->id)
            ->orderBy('created_at', 'desc')
            ->get()
            ->map(fn($l) => $this->transformLog($l));

        $quests = Quest::where('user_id', $user->id)
            ->where('status', 'active')
            ->get()
            ->map(fn($q) => [
                'id' => $q->id,
                'title' => $q->title,
                'hypothesisItems' => $q->hypothesis_items ?? [],
            ]);

        return Inertia::render('cognitive/logger', [
            'logs' => $logs,
            'quests' => $quests,
        ]);
    }

    public function assets()
    {
        $user = auth()->user();

        $assets = KnowledgeAsset::where('user_id', $user->id)
            ->orderBy('created_at', 'desc')
            ->get()
            ->map(fn($a) => $this->transformAsset($a));

        return Inertia::render('cognitive/assets', [
            'assets' => $assets,
        ]);
    }

    private function transformQuest(Quest $quest): array
    {
        return [
            'id' => $quest->id,
            'title' => $quest->title,
            'objective' => $quest->objective ?? '',
            'status' => $quest->status,
            'parentId' => $quest->parent_id,
            'definitionItems' => $quest->definition_items ?? [],
            'collectionItems' => $quest->collection_items ?? [],
            'hypothesisItems' => $quest->hypothesis_items ?? [],
            'createdAt' => $quest->created_at->toISOString(),
            'updatedAt' => $quest->updated_at->toISOString(),
        ];
    }

    private function transformLog(ThoughtLog $log): array
    {
        return [
            'id' => $log->id,
            'date' => $log->created_at->format('Y/m/d H:i'),
            'content' => $log->content,
            'type' => $log->type,
            'analysis' => $log->analysis ?? '',
            'outcome' => $log->outcome,
            'tags' => $log->tags ?? [],
            'linkedQuestId' => $log->linked_quest_id,
            'linkedItemId' => $log->linked_item_id,
            'createdAt' => $log->created_at->toISOString(),
            'updatedAt' => $log->updated_at->toISOString(),
        ];
    }

    private function transformAsset(KnowledgeAsset $asset): array
    {
        return [
            'id' => $asset->id,
            'title' => $asset->title,
            'content' => $asset->content,
            'category' => $asset->category,
            'relatedTags' => $asset->related_tags ?? [],
            'createdAt' => $asset->created_at->toISOString(),
            'updatedAt' => $asset->updated_at->toISOString(),
        ];
    }
}
