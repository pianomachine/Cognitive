// CognitiveOS Type Definitions

// Log type classification
export type LogType = 'success' | 'failure';

// Quest item (individual definition, collection, or hypothesis entry)
export interface QuestItem {
    id: string;
    content: string;
    createdQuestId?: string; // ID of derived sub-quest
    isCompleted?: boolean;
}

// Quest (The main question/objective)
export interface Quest {
    id: number;
    title: string;
    objective: string;
    status: 'active' | 'completed';
    parentId?: number; // Parent quest ID for sub-quests
    definitionItems: QuestItem[];
    collectionItems: QuestItem[];
    hypothesisItems: QuestItem[];
    createdAt: string;
    updatedAt: string;
}

// Thought log (Action record)
export interface ThoughtLog {
    id: number;
    date: string;
    content: string;
    type: LogType;
    analysis: string;
    outcome: string;
    tags: string[];
    linkedQuestId?: number;
    linkedItemId?: string;
    createdAt: string;
    updatedAt: string;
}

// Knowledge asset category
export type AssetCategory = 'reproducibility' | 'definition' | 'hypothesis';

// Knowledge asset (Extracted wisdom)
export interface KnowledgeAsset {
    id: number;
    title: string;
    content: string;
    category: AssetCategory;
    relatedTags: string[];
    createdAt: string;
    updatedAt: string;
}

// Logging context (which hypothesis is being verified)
export interface LoggingContext {
    questId: number;
    questTitle: string;
    itemId: string;
    itemContent: string;
}

// Dashboard statistics
export interface DashboardStats {
    totalLogs: number;
    successCount: number;
    failureCount: number;
    assetCount: number;
    activeQuestCount: number;
}

// Page props for CognitiveOS
export interface CognitivePageProps {
    quests: Quest[];
    logs: ThoughtLog[];
    assets: KnowledgeAsset[];
    stats: DashboardStats;
}
