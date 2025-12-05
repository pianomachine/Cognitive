import { Head, Link } from '@inertiajs/react';
import { useState } from 'react';
import { Plus, Trash2, ArrowRight, GitBranch, PenTool, Library, Lightbulb } from 'lucide-react';
import CognitiveLayout from '@/layouts/cognitive-layout';
import { useLanguage } from '@/hooks/use-language';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import type { Quest } from '@/types/cognitive';

interface Props {
    quests: Quest[];
}

export default function Quests({ quests: initialQuests }: Props) {
    const { t } = useLanguage();
    const [quests, setQuests] = useState<Quest[]>(initialQuests);
    const [newQuestTitle, setNewQuestTitle] = useState('');
    const [newQuestObjective, setNewQuestObjective] = useState('');
    const [isSubmitting, setIsSubmitting] = useState(false);

    const addQuest = async () => {
        if (!newQuestTitle || isSubmitting) return;
        setIsSubmitting(true);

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
                    title: newQuestTitle,
                    objective: newQuestObjective,
                }),
            });

            if (response.ok) {
                const newQuest = await response.json();
                setQuests([newQuest, ...quests]);
                setNewQuestTitle('');
                setNewQuestObjective('');
            }
        } catch (error) {
            console.error('Failed to create quest:', error);
        } finally {
            setIsSubmitting(false);
        }
    };

    const deleteQuest = async (id: number, e: React.MouseEvent) => {
        e.preventDefault();
        e.stopPropagation();

        try {
            const response = await fetch(`/api/quests/${id}`, {
                method: 'DELETE',
                headers: {
                    'Accept': 'application/json',
                    'X-Requested-With': 'XMLHttpRequest',
                    'X-CSRF-TOKEN': document.querySelector('meta[name="csrf-token"]')?.getAttribute('content') || '',
                },
            });
            if (response.ok) {
                setQuests(quests.filter((q) => q.id !== id));
            }
        } catch (error) {
            console.error('Failed to delete quest:', error);
        }
    };

    return (
        <CognitiveLayout>
            <Head title={`CognitiveOS - ${t('nav.quests')}`} />

            <div className="mx-auto max-w-4xl space-y-8">
                <div className="flex flex-col gap-2">
                    <h1 className="text-3xl font-bold text-white">{t('quests.title')}</h1>
                    <p className="text-slate-400">{t('quests.subtitle')}</p>
                </div>

                {/* New Quest Form */}
                <div className="rounded-xl border border-slate-700 bg-gradient-to-r from-slate-900 to-slate-800 p-6">
                    <h3 className="mb-4 flex items-center gap-2 font-bold text-emerald-400">
                        <Plus className="h-4 w-4" /> {t('quests.newQuest')}
                    </h3>
                    <div className="space-y-4">
                        <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
                            <div>
                                <label className="text-xs font-bold uppercase tracking-wider text-slate-500">{t('quests.questionLabel')}</label>
                                <Input
                                    value={newQuestTitle}
                                    onChange={(e) => setNewQuestTitle(e.target.value)}
                                    placeholder={t('quests.questionPlaceholder')}
                                    className="mt-1 border-slate-700 bg-slate-950 text-white focus:border-emerald-500 focus:outline-none"
                                />
                            </div>
                            <div>
                                <label className="text-xs font-bold uppercase tracking-wider text-slate-500">{t('quests.objectiveLabel')}</label>
                                <Input
                                    value={newQuestObjective}
                                    onChange={(e) => setNewQuestObjective(e.target.value)}
                                    placeholder={t('quests.objectivePlaceholder')}
                                    className="mt-1 border-slate-700 bg-slate-950 text-white focus:border-emerald-500 focus:outline-none"
                                />
                            </div>
                        </div>
                        <Button
                            type="button"
                            onClick={addQuest}
                            disabled={!newQuestTitle || isSubmitting}
                            className="w-full bg-emerald-600 font-bold text-white transition-colors hover:bg-emerald-500"
                        >
                            {t('quests.startQuest')}
                        </Button>
                    </div>
                </div>

                {/* Quest List */}
                <div className="grid gap-4">
                    {quests.map((quest) => (
                        <Link
                            key={quest.id}
                            href={`/cognitive/quests/${quest.id}`}
                            className="group relative cursor-pointer overflow-hidden rounded-xl border border-slate-800 bg-slate-900 p-6 transition-all hover:border-emerald-500/50"
                        >
                            <div className="absolute left-0 top-0 h-full w-1 bg-emerald-500"></div>
                            <div className="flex items-start justify-between">
                                <div>
                                    <div className="mb-1 flex items-center gap-2">
                                        {quest.parentId && <GitBranch className="h-4 w-4 text-slate-500" />}
                                        <h3 className="text-xl font-bold text-white transition-colors group-hover:text-emerald-300">
                                            {quest.title}
                                        </h3>
                                    </div>
                                    <p className="mb-4 font-mono text-sm text-emerald-400">{t('quests.objective')}: {quest.objective}</p>
                                    <div className="flex gap-4 text-xs text-slate-500">
                                        <span className="flex items-center gap-1">
                                            <PenTool className="h-3 w-3" /> {quest.definitionItems?.length || 0}
                                        </span>
                                        <span className="flex items-center gap-1">
                                            <Library className="h-3 w-3" /> {quest.collectionItems?.length || 0}
                                        </span>
                                        <span className="flex items-center gap-1">
                                            <Lightbulb className="h-3 w-3" /> {quest.hypothesisItems?.length || 0}
                                        </span>
                                    </div>
                                </div>
                                <button
                                    onClick={(e) => deleteQuest(quest.id, e)}
                                    className="p-2 text-slate-600 hover:text-rose-500"
                                >
                                    <Trash2 className="h-5 w-5" />
                                </button>
                            </div>
                            <div className="mt-4 flex items-center gap-2 text-sm text-slate-400 group-hover:text-emerald-400">
                                <span>{t('quests.clickToDrillDown')}</span>
                                <ArrowRight className="h-4 w-4" />
                            </div>
                        </Link>
                    ))}
                    {quests.length === 0 && (
                        <p className="py-8 text-center italic text-slate-500">{t('quests.noQuests')}</p>
                    )}
                </div>
            </div>
        </CognitiveLayout>
    );
}
