import { Head } from '@inertiajs/react';
import { useState } from 'react';
import { Trash2 } from 'lucide-react';
import CognitiveLayout from '@/layouts/cognitive-layout';
import { useLanguage } from '@/hooks/use-language';
import { Input } from '@/components/ui/input';
import type { KnowledgeAsset } from '@/types/cognitive';

interface Props {
    assets: KnowledgeAsset[];
}

export default function Assets({ assets: initialAssets }: Props) {
    const { t } = useLanguage();
    const [assets, setAssets] = useState<KnowledgeAsset[]>(initialAssets);
    const [searchTerm, setSearchTerm] = useState('');

    const filteredAssets = assets.filter(
        (a) =>
            a.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
            a.content.toLowerCase().includes(searchTerm.toLowerCase())
    );

    const handleDeleteAsset = async (assetId: number) => {
        try {
            const response = await fetch(`/api/knowledge-assets/${assetId}`, {
                method: 'DELETE',
                headers: {
                    'Accept': 'application/json',
                    'X-Requested-With': 'XMLHttpRequest',
                    'X-CSRF-TOKEN': document.querySelector('meta[name="csrf-token"]')?.getAttribute('content') || '',
                },
            });
            if (response.ok) {
                setAssets(assets.filter((a) => a.id !== assetId));
            }
        } catch (error) {
            console.error('Failed to delete asset:', error);
        }
    };

    const getCategoryLabel = (category: string) => {
        return t(`assets.categories.${category}`) || category;
    };

    return (
        <CognitiveLayout>
            <Head title={`CognitiveOS - ${t('nav.assets')}`} />

            <div className="mx-auto max-w-4xl space-y-6">
                <div className="flex flex-col gap-2">
                    <h1 className="text-3xl font-bold text-white">{t('assets.title')}</h1>
                    <p className="text-slate-400">{t('assets.subtitle')}</p>
                </div>

                {/* Search */}
                <div className="flex gap-4">
                    <Input
                        value={searchTerm}
                        onChange={(e) => setSearchTerm(e.target.value)}
                        placeholder={t('assets.searchPlaceholder')}
                        className="flex-1 border-slate-800 bg-slate-900 text-white"
                    />
                </div>

                {/* Assets Grid */}
                <div className="grid grid-cols-1 gap-4">
                    {filteredAssets.map((asset) => (
                        <div key={asset.id} className="group relative rounded-xl border border-slate-800 bg-slate-900 p-6">
                            <button
                                type="button"
                                onClick={() => handleDeleteAsset(asset.id)}
                                className="absolute right-4 top-4 text-slate-600 opacity-0 transition-all hover:text-rose-400 group-hover:opacity-100"
                            >
                                <Trash2 className="h-4 w-4" />
                            </button>
                            <div className="mb-2 flex justify-between">
                                <span
                                    className={`rounded border px-2 py-1 text-xs ${
                                        asset.category === 'reproducibility'
                                            ? 'border-emerald-900 text-emerald-400'
                                            : asset.category === 'definition'
                                              ? 'border-blue-900 text-blue-400'
                                              : 'border-purple-900 text-purple-400'
                                    }`}
                                >
                                    {getCategoryLabel(asset.category)}
                                </span>
                                <span className="text-xs text-slate-500">{new Date(asset.createdAt).toLocaleDateString()}</span>
                            </div>
                            <h3 className="text-lg font-bold text-white">{asset.title}</h3>
                            <p className="mt-2 whitespace-pre-wrap text-sm text-slate-400">{asset.content}</p>
                        </div>
                    ))}
                    {filteredAssets.length === 0 && (
                        <p className="py-8 text-center italic text-slate-500">
                            {searchTerm ? t('assets.noMatchingAssets') : t('assets.noAssets')}
                        </p>
                    )}
                </div>
            </div>
        </CognitiveLayout>
    );
}
