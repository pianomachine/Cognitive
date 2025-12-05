import { Head, router } from '@inertiajs/react';
import { useState, useEffect } from 'react';
import { Save, Trash2, CheckCircle, XCircle, FlaskConical, X } from 'lucide-react';
import CognitiveLayout from '@/layouts/cognitive-layout';
import { useLanguage } from '@/hooks/use-language';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import type { ThoughtLog, LogType, QuestItem } from '@/types/cognitive';

interface QuestSummary {
    id: number;
    title: string;
    hypothesisItems: QuestItem[];
}

interface Props {
    logs: ThoughtLog[];
    quests: QuestSummary[];
}

export default function Logger({ logs: initialLogs, quests }: Props) {
    const { t } = useLanguage();
    const [logs, setLogs] = useState<ThoughtLog[]>(initialLogs);
    const [inputContent, setInputContent] = useState('');
    const [inputType, setInputType] = useState<LogType>('success');
    const [inputAnalysis, setInputAnalysis] = useState('');
    const [inputOutcome, setInputOutcome] = useState('');
    const [isSubmitting, setIsSubmitting] = useState(false);

    // Logging context from URL params
    const [loggingContext, setLoggingContext] = useState<{
        questId: number;
        questTitle: string;
        itemId: string;
        itemContent: string;
    } | null>(null);

    useEffect(() => {
        // Parse URL params for logging context
        const params = new URLSearchParams(window.location.search);
        const questId = params.get('questId');
        const itemId = params.get('itemId');

        if (questId && itemId) {
            const quest = quests.find((q) => q.id === parseInt(questId));
            if (quest) {
                const item = quest.hypothesisItems.find((i) => i.id === itemId);
                if (item) {
                    setLoggingContext({
                        questId: quest.id,
                        questTitle: quest.title,
                        itemId: item.id,
                        itemContent: item.content,
                    });
                }
            }
        }
    }, [quests]);

    const handleSave = async () => {
        if (!inputContent || !inputOutcome || isSubmitting) return;
        setIsSubmitting(true);

        try {
            const response = await fetch('/api/thought-logs', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                    'Accept': 'application/json',
                    'X-Requested-With': 'XMLHttpRequest',
                    'X-CSRF-TOKEN': document.querySelector('meta[name="csrf-token"]')?.getAttribute('content') || '',
                },
                body: JSON.stringify({
                    content: inputContent,
                    type: inputType,
                    analysis: inputAnalysis,
                    outcome: inputOutcome,
                    tags: [],
                    linked_quest_id: loggingContext?.questId || null,
                    linked_item_id: loggingContext?.itemId || null,
                }),
            });

            if (response.ok) {
                const data = await response.json();
                setLogs([data.log, ...logs]);
                setInputContent('');
                setInputAnalysis('');
                setInputOutcome('');
                setLoggingContext(null);
                // Clear URL params
                router.replace('/cognitive/logger', { preserveState: true });
            }
        } catch (error) {
            console.error('Failed to save log:', error);
        } finally {
            setIsSubmitting(false);
        }
    };

    const handleDeleteLog = async (logId: number) => {
        try {
            const response = await fetch(`/api/thought-logs/${logId}`, {
                method: 'DELETE',
                headers: {
                    'Accept': 'application/json',
                    'X-Requested-With': 'XMLHttpRequest',
                    'X-CSRF-TOKEN': document.querySelector('meta[name="csrf-token"]')?.getAttribute('content') || '',
                },
            });
            if (response.ok) {
                setLogs(logs.filter((l) => l.id !== logId));
            }
        } catch (error) {
            console.error('Failed to delete log:', error);
        }
    };

    const clearContext = () => {
        setLoggingContext(null);
        router.replace('/cognitive/logger', { preserveState: true });
    };

    return (
        <CognitiveLayout>
            <Head title={`CognitiveOS - ${t('nav.logger')}`} />

            <div className="mx-auto max-w-4xl space-y-8">
                <div className="flex flex-col gap-2">
                    <h1 className="text-3xl font-bold text-white">{t('logger.title')}</h1>
                    <p className="text-slate-400">{t('logger.subtitle')}</p>
                </div>

                {/* Logging Context Banner */}
                {loggingContext && (
                    <div className="flex animate-pulse items-center justify-between rounded-xl border border-blue-500/50 bg-blue-900/30 p-4">
                        <div className="flex items-center gap-3">
                            <div className="rounded-full bg-blue-500 p-2 text-white">
                                <FlaskConical className="h-5 w-5" />
                            </div>
                            <div>
                                <p className="text-xs font-bold uppercase tracking-wider text-blue-200">{t('logger.verifyingHypothesis')}</p>
                                <p className="font-medium text-white">{loggingContext.itemContent}</p>
                                <p className="text-xs text-blue-300/70">{t('logger.quest')}: {loggingContext.questTitle}</p>
                            </div>
                        </div>
                        <button
                            type="button"
                            onClick={clearContext}
                            className="rounded-lg p-2 text-blue-300 transition-colors hover:bg-blue-900/50 hover:text-white"
                        >
                            <X className="h-5 w-5" />
                        </button>
                    </div>
                )}

                {/* Input Form */}
                <div className="rounded-xl border border-slate-800 bg-slate-900 p-6 shadow-xl shadow-slate-950/50">
                    <div className="mb-6 flex gap-4">
                        <button
                            type="button"
                            onClick={() => setInputType('success')}
                            className={`flex flex-1 items-center justify-center gap-2 rounded-lg py-3 font-bold transition-all ${
                                inputType === 'success' ? 'bg-emerald-600 text-white' : 'bg-slate-800 text-slate-400'
                            }`}
                        >
                            <CheckCircle className="h-5 w-5" /> {t('logger.success')}
                        </button>
                        <button
                            type="button"
                            onClick={() => setInputType('failure')}
                            className={`flex flex-1 items-center justify-center gap-2 rounded-lg py-3 font-bold transition-all ${
                                inputType === 'failure' ? 'bg-rose-600 text-white' : 'bg-slate-800 text-slate-400'
                            }`}
                        >
                            <XCircle className="h-5 w-5" /> {t('logger.failure')}
                        </button>
                    </div>
                    <div className="space-y-4">
                        <Input
                            value={inputContent}
                            onChange={(e) => setInputContent(e.target.value)}
                            placeholder={t('logger.eventPlaceholder')}
                            className="border-slate-700 bg-slate-800 text-white focus:border-emerald-500"
                        />
                        <Textarea
                            value={inputAnalysis}
                            onChange={(e) => setInputAnalysis(e.target.value)}
                            placeholder={t('logger.analysisPlaceholder')}
                            className="h-24 border-slate-700 bg-slate-800 text-white focus:border-emerald-500"
                        />
                        <Textarea
                            value={inputOutcome}
                            onChange={(e) => setInputOutcome(e.target.value)}
                            placeholder={inputType === 'success' ? t('logger.outcomeSuccessPlaceholder') : t('logger.outcomeFailurePlaceholder')}
                            className="h-20 border-slate-700 bg-slate-800/50 text-emerald-400"
                        />
                        <div className="flex justify-end pt-2">
                            <Button
                                type="button"
                                onClick={handleSave}
                                disabled={!inputContent || !inputOutcome || isSubmitting}
                                className="bg-emerald-500 font-bold text-slate-900 hover:bg-emerald-400"
                            >
                                <Save className="h-4 w-4" /> {t('logger.record')}
                            </Button>
                        </div>
                    </div>
                </div>

                {/* Log Stream */}
                <div className="space-y-4">
                    <h2 className="flex items-center gap-2 border-b border-slate-800 pb-2 text-xl font-bold text-white">{t('logger.logStream')}</h2>
                    {logs.map((log) => (
                        <div key={log.id} className="rounded-lg border border-slate-800 bg-slate-900 p-4 transition-colors hover:border-slate-700">
                            <div className="mb-2 flex items-start justify-between">
                                <div className="flex items-center gap-3">
                                    <span
                                        className={`rounded-full p-1 ${log.type === 'success' ? 'bg-emerald-500/20 text-emerald-400' : 'bg-rose-500/20 text-rose-400'}`}
                                    >
                                        {log.type === 'success' ? <CheckCircle className="h-4 w-4" /> : <XCircle className="h-4 w-4" />}
                                    </span>
                                    <span className="font-mono text-sm text-slate-500">{log.date}</span>
                                </div>
                                <button
                                    type="button"
                                    onClick={() => handleDeleteLog(log.id)}
                                    className="text-slate-600 transition-colors hover:text-rose-400"
                                >
                                    <Trash2 className="h-4 w-4" />
                                </button>
                            </div>
                            <p className="mb-2 font-medium text-white">{log.content}</p>
                            {log.linkedItemId && (
                                <div className="mb-2 inline-flex items-center gap-1 rounded border border-blue-900/50 bg-blue-900/30 px-2 py-0.5 text-xs text-blue-300">
                                    <FlaskConical className="h-3 w-3" /> {t('logger.linkedToHypothesis')}
                                </div>
                            )}
                            <div className="space-y-1 border-l-2 border-slate-700 pl-4">
                                <p className="text-sm text-slate-400">{t('logger.analysis')}: {log.analysis}</p>
                                <p className={`text-sm font-bold ${log.type === 'success' ? 'text-emerald-400' : 'text-rose-400'}`}>
                                    &#8594; {log.outcome}
                                </p>
                            </div>
                        </div>
                    ))}
                    {logs.length === 0 && <p className="py-8 text-center italic text-slate-500">{t('logger.noLogs')}</p>}
                </div>
            </div>
        </CognitiveLayout>
    );
}
