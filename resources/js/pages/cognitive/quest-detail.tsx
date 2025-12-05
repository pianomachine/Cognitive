import { Head, Link, router } from '@inertiajs/react';
import { useState } from 'react';
import {
    ArrowLeft,
    Plus,
    Trash2,
    CheckCircle,
    XCircle,
    ChevronRight,
    ChevronDown,
    PenTool,
    Library,
    Lightbulb,
    GitBranch,
    CornerUpLeft,
    FlaskConical,
    History,
} from 'lucide-react';
import CognitiveLayout from '@/layouts/cognitive-layout';
import { useLanguage } from '@/hooks/use-language';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import type { Quest, QuestItem, ThoughtLog } from '@/types/cognitive';

interface Props {
    quest: Quest;
    relatedLogs: ThoughtLog[];
    allQuests: Quest[];
}

export default function QuestDetail({ quest: initialQuest, relatedLogs, allQuests }: Props) {
    const { t } = useLanguage();
    const [quest, setQuest] = useState<Quest>(initialQuest);

    const updateQuest = async (updates: Partial<Quest>) => {
        try {
            const response = await fetch(`/api/quests/${quest.id}`, {
                method: 'PUT',
                headers: {
                    'Content-Type': 'application/json',
                    'Accept': 'application/json',
                    'X-Requested-With': 'XMLHttpRequest',
                    'X-CSRF-TOKEN': document.querySelector('meta[name="csrf-token"]')?.getAttribute('content') || '',
                },
                body: JSON.stringify({
                    title: updates.title ?? quest.title,
                    objective: updates.objective ?? quest.objective,
                    definition_items: updates.definitionItems ?? quest.definitionItems,
                    collection_items: updates.collectionItems ?? quest.collectionItems,
                    hypothesis_items: updates.hypothesisItems ?? quest.hypothesisItems,
                }),
            });

            if (response.ok) {
                const updatedQuest = await response.json();
                setQuest(updatedQuest);
            }
        } catch (error) {
            console.error('Failed to update quest:', error);
        }
    };

    const deriveSubQuest = async (hypothesisItem: QuestItem) => {
        try {
            const response = await fetch('/api/quests', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                    'Accept': 'application/json',
                    'X-Requested-With': 'XMLHttpRequest',
                    'X-CSRF-TOKEN': document.querySelector('meta[name="csrf-token"]')?.getAttribute('content') || '',
                },
                body: JSON.stringify({
                    title: `[${t('questDetail.derivedQuest')}] ${hypothesisItem.content}`,
                    objective: '',
                    parent_id: quest.id,
                }),
            });

            if (response.ok) {
                const newQuest = await response.json();

                const updatedHypothesisItems = quest.hypothesisItems.map((item) =>
                    item.id === hypothesisItem.id ? { ...item, createdQuestId: String(newQuest.id) } : item
                );
                await updateQuest({ hypothesisItems: updatedHypothesisItems });

                router.visit(`/cognitive/quests/${newQuest.id}`);
            }
        } catch (error) {
            console.error('Failed to derive sub-quest:', error);
        }
    };

    const parentQuest = quest.parentId ? allQuests.find((q) => q.id === quest.parentId) : null;

    return (
        <CognitiveLayout>
            <Head title={`CognitiveOS - ${quest.title}`} />

            <div className="mx-auto max-w-6xl space-y-6">
                {parentQuest && (
                    <Link
                        href={`/cognitive/quests/${parentQuest.id}`}
                        className="group mb-2 flex items-center gap-2 text-sm text-slate-500 transition-colors hover:text-emerald-400"
                    >
                        <CornerUpLeft className="h-4 w-4 transition-transform group-hover:-translate-x-0.5 group-hover:-translate-y-0.5" />
                        <span className="font-mono">{t('questDetail.parent')}: {parentQuest.title}</span>
                    </Link>
                )}

                <div className="mb-6 flex items-start gap-4 border-b border-slate-800 pb-6">
                    <Link
                        href="/cognitive/quests"
                        className="mt-1 rounded-full bg-slate-800 p-2 text-slate-400 transition-colors hover:bg-slate-700 hover:text-white"
                    >
                        <ArrowLeft className="h-5 w-5" />
                    </Link>
                    <div className="flex-1 space-y-2">
                        <div className="mb-1 flex items-center gap-3">
                            {quest.parentId && (
                                <span className="flex shrink-0 items-center gap-1 rounded bg-slate-800 px-2 py-0.5 text-xs text-slate-400">
                                    <GitBranch className="h-3 w-3" /> {t('quests.subQuest')}
                                </span>
                            )}
                            <input
                                value={quest.title}
                                onChange={(e) => setQuest({ ...quest, title: e.target.value })}
                                onBlur={() => updateQuest({ title: quest.title })}
                                className="w-full border-b border-transparent bg-transparent p-0 text-2xl font-bold text-white transition-colors focus:border-emerald-500 focus:outline-none focus:ring-0"
                            />
                        </div>
                        <div className="flex items-center gap-2">
                            <span className="shrink-0 font-mono text-sm text-emerald-400">{t('quests.objective')}:</span>
                            <input
                                value={quest.objective}
                                onChange={(e) => setQuest({ ...quest, objective: e.target.value })}
                                onBlur={() => updateQuest({ objective: quest.objective })}
                                placeholder={t('quests.objectivePlaceholder')}
                                className="w-full border-b border-transparent bg-transparent p-0 font-mono text-sm text-emerald-400 placeholder-emerald-400/30 transition-colors focus:border-emerald-500/50 focus:outline-none focus:ring-0"
                            />
                        </div>
                    </div>
                </div>

                <div className="grid h-[600px] grid-cols-1 gap-6 md:grid-cols-3">
                    <DrillDownSection
                        title={t('questDetail.definition.title')}
                        description={t('questDetail.definition.description')}
                        items={quest.definitionItems || []}
                        colorClass="text-blue-400"
                        icon={<PenTool className="h-5 w-5" />}
                        t={t}
                        onAdd={(text) => {
                            const newItems = [...(quest.definitionItems || []), { id: Date.now().toString(), content: text }];
                            setQuest({ ...quest, definitionItems: newItems });
                            updateQuest({ definitionItems: newItems });
                        }}
                        onDelete={(id) => {
                            const newItems = quest.definitionItems.filter((i) => i.id !== id);
                            setQuest({ ...quest, definitionItems: newItems });
                            updateQuest({ definitionItems: newItems });
                        }}
                    />
                    <DrillDownSection
                        title={t('questDetail.collection.title')}
                        description={t('questDetail.collection.description')}
                        items={quest.collectionItems || []}
                        colorClass="text-purple-400"
                        icon={<Library className="h-5 w-5" />}
                        t={t}
                        onAdd={(text) => {
                            const newItems = [...(quest.collectionItems || []), { id: Date.now().toString(), content: text }];
                            setQuest({ ...quest, collectionItems: newItems });
                            updateQuest({ collectionItems: newItems });
                        }}
                        onDelete={(id) => {
                            const newItems = quest.collectionItems.filter((i) => i.id !== id);
                            setQuest({ ...quest, collectionItems: newItems });
                            updateQuest({ collectionItems: newItems });
                        }}
                    />
                    <DrillDownSection
                        title={t('questDetail.hypothesis.title')}
                        description={t('questDetail.hypothesis.description')}
                        items={quest.hypothesisItems || []}
                        colorClass="text-yellow-400"
                        icon={<Lightbulb className="h-5 w-5" />}
                        relatedLogs={relatedLogs}
                        allQuests={allQuests}
                        questId={quest.id}
                        t={t}
                        onAdd={(text) => {
                            const newItems = [...(quest.hypothesisItems || []), { id: Date.now().toString(), content: text }];
                            setQuest({ ...quest, hypothesisItems: newItems });
                            updateQuest({ hypothesisItems: newItems });
                        }}
                        onDelete={(id) => {
                            const newItems = quest.hypothesisItems.filter((i) => i.id !== id);
                            setQuest({ ...quest, hypothesisItems: newItems });
                            updateQuest({ hypothesisItems: newItems });
                        }}
                        onDerive={deriveSubQuest}
                    />
                </div>
            </div>
        </CognitiveLayout>
    );
}

function DrillDownSection({
    title,
    description,
    items,
    colorClass,
    icon,
    onAdd,
    onDelete,
    onDerive,
    relatedLogs,
    allQuests,
    questId,
    t,
}: {
    title: string;
    description: string;
    items: QuestItem[];
    colorClass: string;
    icon: React.ReactNode;
    onAdd: (text: string) => void;
    onDelete: (id: string) => void;
    onDerive?: (item: QuestItem) => void;
    relatedLogs?: ThoughtLog[];
    allQuests?: Quest[];
    questId?: number;
    t: (key: string, params?: Record<string, string | number>) => string;
}) {
    const [newItemText, setNewItemText] = useState('');
    const [expandedItemId, setExpandedItemId] = useState<string | null>(null);

    return (
        <div className="flex h-full flex-col rounded-xl border border-slate-800 bg-slate-900 p-6">
            <div className="mb-4">
                <h3 className={`${colorClass} flex items-center gap-2 text-lg font-bold`}>
                    {icon} {title}
                </h3>
                <p className="mt-1 text-xs text-slate-500">{description}</p>
            </div>

            <div className="mb-4 max-h-[400px] flex-1 space-y-2 overflow-y-auto pr-1">
                {items.map((item) => {
                    const itemLogs = relatedLogs?.filter((l) => l.linkedItemId === item.id) || [];

                    return (
                        <div
                            key={item.id}
                            className="group rounded-lg border border-slate-800 bg-slate-950 p-3 transition-all hover:border-slate-700"
                        >
                            <div className="flex items-start gap-3">
                                <div className={`mt-1.5 h-1.5 w-1.5 rounded-full ${colorClass.replace('text-', 'bg-')}`}></div>
                                <div className="flex-1">
                                    <p className="whitespace-pre-wrap text-sm leading-relaxed text-slate-200">{item.content}</p>

                                    {item.createdQuestId && allQuests && (
                                        <Link
                                            href={`/cognitive/quests/${item.createdQuestId}`}
                                            className="mt-2 flex items-center gap-1 rounded bg-emerald-900/20 px-2 py-1 text-xs text-emerald-400 transition-colors hover:bg-emerald-900/40"
                                        >
                                            <GitBranch className="h-3 w-3" />
                                            {t('questDetail.derivedQuest')}: {allQuests.find((q) => String(q.id) === item.createdQuestId)?.title || 'Unknown'}
                                        </Link>
                                    )}

                                    {itemLogs.length > 0 && (
                                        <button
                                            type="button"
                                            onClick={() => setExpandedItemId(expandedItemId === item.id ? null : item.id)}
                                            className="mt-2 flex items-center gap-1 text-xs text-blue-400 transition-colors hover:text-blue-300"
                                        >
                                            <History className="h-3 w-3" />
                                            {t('questDetail.verifiedLogs', { count: itemLogs.length })}{' '}
                                            {expandedItemId === item.id ? <ChevronDown className="h-3 w-3" /> : <ChevronRight className="h-3 w-3" />}
                                        </button>
                                    )}
                                </div>

                                <div className="flex items-center gap-1 opacity-0 transition-opacity group-hover:opacity-100">
                                    {questId && (
                                        <Link
                                            href={`/cognitive/logger?questId=${questId}&itemId=${item.id}`}
                                            className="rounded p-1.5 text-slate-500 transition-colors hover:bg-slate-800 hover:text-blue-400"
                                            title={t('questDetail.verifyHypothesis')}
                                        >
                                            <FlaskConical className="h-4 w-4" />
                                        </Link>
                                    )}
                                    {onDerive && !item.createdQuestId && (
                                        <button
                                            type="button"
                                            onClick={() => onDerive(item)}
                                            title={t('questDetail.deriveSubQuest')}
                                            className="rounded p-1.5 text-slate-500 transition-colors hover:bg-slate-800 hover:text-emerald-400"
                                        >
                                            <GitBranch className="h-4 w-4" />
                                        </button>
                                    )}
                                    <button
                                        type="button"
                                        onClick={() => onDelete(item.id)}
                                        className="rounded p-1.5 text-slate-500 transition-colors hover:bg-slate-800 hover:text-rose-500"
                                    >
                                        <Trash2 className="h-4 w-4" />
                                    </button>
                                </div>
                            </div>

                            {expandedItemId === item.id && itemLogs.length > 0 && (
                                <div className="mt-3 space-y-2 border-l-2 border-slate-800 pl-4">
                                    {itemLogs.map((log) => (
                                        <div key={log.id} className="rounded border border-slate-800 bg-slate-900 p-2 text-xs">
                                            <div className="mb-1 flex items-center gap-2">
                                                {log.type === 'success' ? (
                                                    <CheckCircle className="h-3 w-3 text-emerald-500" />
                                                ) : (
                                                    <XCircle className="h-3 w-3 text-rose-500" />
                                                )}
                                                <span className="text-slate-500">{log.date}</span>
                                            </div>
                                            <p className="text-slate-300">{log.content}</p>
                                            <p className="mt-1 text-slate-500">&#8594; {log.outcome}</p>
                                        </div>
                                    ))}
                                </div>
                            )}
                        </div>
                    );
                })}
                {items.length === 0 && <p className="py-4 text-center text-sm italic text-slate-600">{t('questDetail.noItems')}</p>}
            </div>

            <div className="mt-auto">
                <div className="flex gap-2">
                    <Input
                        value={newItemText}
                        onChange={(e) => setNewItemText(e.target.value)}
                        onKeyDown={(e) => {
                            if (e.key === 'Enter' && newItemText) {
                                onAdd(newItemText);
                                setNewItemText('');
                            }
                        }}
                        placeholder={t('questDetail.addNewItem')}
                        className="flex-1 border-slate-700 bg-slate-800 px-3 py-2 text-sm text-white focus:border-emerald-500 focus:outline-none"
                    />
                    <Button
                        type="button"
                        onClick={() => {
                            if (newItemText) {
                                onAdd(newItemText);
                                setNewItemText('');
                            }
                        }}
                        disabled={!newItemText}
                        size="icon"
                        className="bg-slate-800 text-slate-400 transition-colors hover:bg-emerald-600 hover:text-white disabled:opacity-50"
                    >
                        <Plus className="h-5 w-5" />
                    </Button>
                </div>
            </div>
        </div>
    );
}
