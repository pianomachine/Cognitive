export const translations = {
    en: {
        // Common
        app: {
            name: 'COGNITIVE',
            version: 'OS v1.5',
        },
        nav: {
            dashboard: 'Dashboard',
            quests: 'Quests',
            logger: 'Action Log',
            assets: 'Assets',
        },
        // Dashboard
        dashboard: {
            title: 'Cockpit',
            subtitle: 'Welcome to the thought OS. Check the current state function.',
            stats: {
                totalActions: 'Total Actions',
                successFailure: '{success} Success / {failure} Failure',
                zippedAssets: 'Zipped Assets',
                assetTypes: 'Reproducibility / Definition / Hypothesis',
                activeQuests: 'Active Quests',
                activeQuestsDesc: 'Currently active questions',
            },
            recentActions: 'Recent Actions',
            noLogs: 'No logs yet.',
            viewAllLogs: 'View all logs / New record',
        },
        // Quests
        quests: {
            title: 'Quests (Questions)',
            subtitle: '"We can only move in the direction of the question we pose." Set the objective function.',
            newQuest: 'Start a new question',
            questionLabel: 'The Question',
            questionPlaceholder: 'e.g., How to achieve X in Y?',
            objectiveLabel: 'Objective (Target Function)',
            objectivePlaceholder: 'What to maximize?',
            startQuest: 'Start Quest',
            clickToDrillDown: 'Click to Drill Down',
            noQuests: 'No quests yet. Start your first question above.',
            subQuest: 'Sub-Quest',
            objective: 'Objective',
        },
        // Quest Detail
        questDetail: {
            parent: 'Parent',
            definition: {
                title: 'Definition',
                description: 'Define understanding. Clarify the goal.',
            },
            collection: {
                title: 'Collection',
                description: 'Gather past logs, web, books. Collect input fragments.',
            },
            hypothesis: {
                title: 'Hypothesis',
                description: "Reverse thinking from 'What if achieved?' Derive further questions.",
            },
            addNewItem: 'Add new item...',
            noItems: 'No items yet. Add one below.',
            derivedQuest: 'Derived Quest',
            verifiedLogs: '{count} Verified Logs',
            verifyHypothesis: 'Verify this hypothesis (Go to Action Log)',
            deriveSubQuest: 'Derive a sub-quest from this hypothesis',
        },
        // Logger
        logger: {
            title: 'Action & Analysis',
            subtitle: 'Record behavior and sublimate it into "reproducibility" or "issue".',
            success: 'Success',
            failure: 'Failure',
            eventPlaceholder: 'Event (What happened?)',
            analysisPlaceholder: 'Analysis/Factors (Why?)',
            outcomeSuccessPlaceholder: 'General rule/function',
            outcomeFailurePlaceholder: 'Next hypothesis/improvement',
            record: 'Record',
            logStream: 'Log Stream',
            noLogs: 'No logs yet. Record your first action above.',
            verifyingHypothesis: 'Verifying Hypothesis',
            quest: 'Quest',
            linkedToHypothesis: 'Linked to Hypothesis',
            analysis: 'Analysis',
        },
        // Assets
        assets: {
            title: 'Knowledge Assets',
            subtitle: 'Archive of zipped growth.',
            searchPlaceholder: 'Search...',
            noAssets: 'No assets yet. Record actions to generate knowledge assets.',
            noMatchingAssets: 'No matching assets found.',
            categories: {
                reproducibility: 'reproducibility',
                definition: 'definition',
                hypothesis: 'hypothesis',
            },
        },
    },
    ja: {
        // Common
        app: {
            name: 'COGNITIVE',
            version: 'OS v1.5',
        },
        nav: {
            dashboard: 'ダッシュボード',
            quests: '問い',
            logger: '行動ログ',
            assets: '知識資産',
        },
        // Dashboard
        dashboard: {
            title: 'コックピット',
            subtitle: '思考のOSへようこそ。現在の状態関数を確認します。',
            stats: {
                totalActions: '総アクション数',
                successFailure: '{success} 成功 / {failure} 失敗',
                zippedAssets: 'Zip化された資産',
                assetTypes: '再現性・定義・仮説',
                activeQuests: 'アクティブな問い',
                activeQuestsDesc: '現在進行中の問い',
            },
            recentActions: '最近のアクション',
            noLogs: 'ログがまだありません。',
            viewAllLogs: '全てのログを見る / 新規記録',
        },
        // Quests
        quests: {
            title: 'クエスト（問い）',
            subtitle: '「人は自分の立てた『問いの方向』にしか進めない」目的関数をセットする。',
            newQuest: '新しい問いを立てる',
            questionLabel: '問い',
            questionPlaceholder: '例: ○○において、○○するには？',
            objectiveLabel: '目的関数',
            objectivePlaceholder: '何を最大化する？',
            startQuest: 'クエスト開始',
            clickToDrillDown: 'クリックして深掘り',
            noQuests: 'まだクエストがありません。上から最初の問いを立てましょう。',
            subQuest: 'サブクエスト',
            objective: '目的関数',
        },
        // Quest Detail
        questDetail: {
            parent: '親クエスト',
            definition: {
                title: '定義',
                description: '「○○における理解とは？」を定義。ゴールを明確にする。',
            },
            collection: {
                title: '収集',
                description: '過去ログ、ネット、本。インプットの断片を集める。',
            },
            hypothesis: {
                title: '仮説',
                description: '「何ができていれば？」からの逆算。ここから更に問いを派生。',
            },
            addNewItem: '新しいアイテムを追加...',
            noItems: 'アイテムがありません。下から追加してください。',
            derivedQuest: '派生クエスト',
            verifiedLogs: '{count}件の検証ログ',
            verifyHypothesis: 'この仮説を検証する（行動ログへ）',
            deriveSubQuest: 'この仮説からサブクエストを派生',
        },
        // Logger
        logger: {
            title: '行動と分析',
            subtitle: '行動の結果を記録し、「再現性」または「課題」に昇華させます。',
            success: '成功',
            failure: '失敗',
            eventPlaceholder: '事象（何が起きた？）',
            analysisPlaceholder: '分析・要因（なぜ？）',
            outcomeSuccessPlaceholder: '汎用的なルール・関数',
            outcomeFailurePlaceholder: '次の仮説・改善策',
            record: '記録',
            logStream: 'ログストリーム',
            noLogs: 'ログがまだありません。上から最初の行動を記録しましょう。',
            verifyingHypothesis: '仮説を検証中',
            quest: 'クエスト',
            linkedToHypothesis: '仮説に紐付け済み',
            analysis: '分析',
        },
        // Assets
        assets: {
            title: '知識資産',
            subtitle: 'Zip化された成長のアーカイブ。',
            searchPlaceholder: '検索...',
            noAssets: 'まだ資産がありません。行動を記録すると知識資産が生成されます。',
            noMatchingAssets: '一致する資産が見つかりません。',
            categories: {
                reproducibility: '再現性',
                definition: '定義',
                hypothesis: '仮説',
            },
        },
    },
} as const;

export type Language = keyof typeof translations;
export type TranslationKeys = typeof translations.en;
