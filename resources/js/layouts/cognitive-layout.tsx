import { Link, usePage } from '@inertiajs/react';
import { Brain, Target, Activity, Database, LayoutDashboard, Globe } from 'lucide-react';
import { PropsWithChildren } from 'react';
import { useLanguage } from '@/hooks/use-language';

export default function CognitiveLayout({ children }: PropsWithChildren) {
    const { url } = usePage();
    const { language, toggleLanguage, t } = useLanguage();

    const navItems = [
        { href: '/cognitive', label: t('nav.dashboard'), icon: <LayoutDashboard /> },
        { href: '/cognitive/quests', label: t('nav.quests'), icon: <Target /> },
        { href: '/cognitive/logger', label: t('nav.logger'), icon: <Activity /> },
        { href: '/cognitive/assets', label: t('nav.assets'), icon: <Database /> },
    ];

    const isActive = (href: string) => {
        if (href === '/cognitive') {
            return url === '/cognitive';
        }
        return url.startsWith(href);
    };

    return (
        <div className="min-h-screen bg-slate-950 font-sans text-slate-200">
            {/* Sidebar */}
            <div className="fixed left-0 top-0 z-10 flex h-screen w-20 flex-col border-r border-slate-800 bg-slate-900 text-slate-300 md:w-64">
                <div className="flex items-center justify-center gap-3 border-b border-slate-800 p-4 md:justify-start md:p-6">
                    <Brain className="h-8 w-8 text-emerald-400" />
                    <span className="hidden text-xl font-bold tracking-wider text-white md:block">
                        {t('app.name')}
                        <br />
                        <span className="text-sm text-emerald-400">{t('app.version')}</span>
                    </span>
                </div>

                <nav className="flex flex-1 flex-col gap-2 px-2 py-6 md:px-4">
                    {navItems.map((item) => (
                        <Link
                            key={item.href}
                            href={item.href}
                            className={`group flex items-center gap-3 rounded-lg p-3 transition-all duration-200 ${
                                isActive(item.href)
                                    ? 'border border-emerald-500/20 bg-emerald-500/10 text-emerald-400'
                                    : 'text-slate-400 hover:bg-slate-800 hover:text-white'
                            }`}
                        >
                            <div className={isActive(item.href) ? 'text-emerald-400' : 'group-hover:text-white'}>
                                {item.icon}
                            </div>
                            <span className="hidden font-medium md:block">{item.label}</span>
                        </Link>
                    ))}
                </nav>

                {/* Language Toggle */}
                <div className="border-t border-slate-800 p-4">
                    <button
                        type="button"
                        onClick={toggleLanguage}
                        className="flex w-full items-center justify-center gap-2 rounded-lg p-3 text-slate-400 transition-colors hover:bg-slate-800 hover:text-white md:justify-start"
                    >
                        <Globe className="h-5 w-5" />
                        <span className="hidden font-medium md:block">
                            {language === 'en' ? 'English' : '日本語'}
                        </span>
                    </button>
                </div>
            </div>

            {/* Main Content */}
            <main className="ml-20 min-h-screen p-4 md:ml-64 md:p-8">
                {children}
            </main>
        </div>
    );
}
