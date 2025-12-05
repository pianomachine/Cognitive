import { Head, Link } from '@inertiajs/react';
import { Zap, BookOpen, Target, Activity, CheckCircle, XCircle } from 'lucide-react';
import CognitiveLayout from '@/layouts/cognitive-layout';
import { useLanguage } from '@/hooks/use-language';
import type { ThoughtLog, DashboardStats } from '@/types/cognitive';

interface Props {
    recentLogs: ThoughtLog[];
    stats: DashboardStats;
}

export default function Dashboard({ recentLogs, stats }: Props) {
    const { t } = useLanguage();

    return (
        <CognitiveLayout>
            <Head title={`CognitiveOS - ${t('nav.dashboard')}`} />

            <div className="space-y-8">
                <div className="flex flex-col gap-2">
                    <h1 className="text-3xl font-bold text-white">{t('dashboard.title')}</h1>
                    <p className="text-slate-400">{t('dashboard.subtitle')}</p>
                </div>

                {/* Stats */}
                <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
                    <StatCard
                        title={t('dashboard.stats.totalActions')}
                        value={stats.totalLogs.toString()}
                        sub={t('dashboard.stats.successFailure', { success: stats.successCount, failure: stats.failureCount })}
                        icon={<Zap className="text-yellow-400" />}
                    />
                    <StatCard
                        title={t('dashboard.stats.zippedAssets')}
                        value={stats.assetCount.toString()}
                        sub={t('dashboard.stats.assetTypes')}
                        icon={<BookOpen className="text-blue-400" />}
                    />
                    <StatCard
                        title={t('dashboard.stats.activeQuests')}
                        value={stats.activeQuestCount.toString()}
                        sub={t('dashboard.stats.activeQuestsDesc')}
                        icon={<Target className="text-emerald-400" />}
                    />
                </div>

                {/* Recent Actions */}
                <div className="grid grid-cols-1 gap-8 lg:grid-cols-2">
                    <div className="rounded-xl border border-slate-800 bg-slate-900 p-6">
                        <h2 className="mb-4 flex items-center gap-2 text-xl font-bold text-white">
                            <Activity className="h-5 w-5 text-emerald-400" /> {t('dashboard.recentActions')}
                        </h2>
                        <div className="space-y-4">
                            {recentLogs.length === 0 && <p className="italic text-slate-500">{t('dashboard.noLogs')}</p>}
                            {recentLogs.map((log) => (
                                <div
                                    key={log.id}
                                    className="flex items-start gap-3 rounded-lg border border-slate-700/50 bg-slate-800/50 p-3"
                                >
                                    {log.type === 'success' ? (
                                        <CheckCircle className="mt-0.5 h-5 w-5 shrink-0 text-emerald-400" />
                                    ) : (
                                        <XCircle className="mt-0.5 h-5 w-5 shrink-0 text-rose-400" />
                                    )}
                                    <div>
                                        <p className="font-medium text-slate-200">{log.content}</p>
                                        <p className="mt-1 text-xs text-slate-500">
                                            {log.date} - {log.outcome}
                                        </p>
                                    </div>
                                </div>
                            ))}
                        </div>
                        <Link
                            href="/cognitive/logger"
                            className="mt-4 block w-full rounded-lg border border-dashed border-slate-700 py-2 text-center text-sm text-slate-400 transition-colors hover:border-emerald-400/50 hover:text-emerald-400"
                        >
                            {t('dashboard.viewAllLogs')}
                        </Link>
                    </div>
                </div>
            </div>
        </CognitiveLayout>
    );
}

function StatCard({ title, value, sub, icon }: { title: string; value: string; sub: string; icon: React.ReactNode }) {
    return (
        <div className="flex items-center justify-between rounded-xl border border-slate-800 bg-slate-900 p-6">
            <div>
                <p className="mb-1 text-sm font-medium text-slate-400">{title}</p>
                <p className="text-3xl font-bold text-white">{value}</p>
                <p className="mt-1 text-xs text-slate-500">{sub}</p>
            </div>
            <div className="rounded-lg bg-slate-800 p-3">{icon}</div>
        </div>
    );
}
