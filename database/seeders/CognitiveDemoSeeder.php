<?php

namespace Database\Seeders;

use App\Models\Quest;
use App\Models\ThoughtLog;
use App\Models\KnowledgeAsset;
use App\Models\User;
use Illuminate\Database\Seeder;

class CognitiveDemoSeeder extends Seeder
{
    /**
     * Run the database seeds.
     *
     * Creates demo data for CognitiveOS application showcase.
     */
    public function run(): void
    {
        // Get the last user (typically the real user who registered)
        // or create a demo user if none exists
        $user = User::latest()->first();

        if (!$user) {
            $user = User::factory()->create([
                'name' => 'Demo User',
                'email' => 'demo@example.com',
            ]);
        }

        // Create parent quest
        $parentQuest = Quest::create([
            'user_id' => $user->id,
            'title' => 'ブラックショールズを理解するには？',
            'objective' => 'ブラックショールズにおける理解度の最大化',
            'status' => 'active',
            'parent_id' => null,
            'definition_items' => [
                [
                    'id' => '1764931248724',
                    'content' => 'ブラックショールズにおける理解度が最大化している状態とはなにか？',
                ],
            ],
            'collection_items' => [
                [
                    'id' => '1764931287065',
                    'content' => 'ブラックショールズにおける理解度が最大化している事例A',
                ],
                [
                    'id' => '1764931290090',
                    'content' => 'ブラックショールズにおける理解度が最大化している事例B',
                ],
                [
                    'id' => '1764931294659',
                    'content' => 'ブラックショールズにおける理解度が最大化している事例C',
                ],
            ],
            'hypothesis_items' => [
                [
                    'id' => '1764931361518',
                    'content' => '○○している状態なら、ブラックショールズにおける理解度が最大化している状態と言えるのでは？',
                    'createdQuestId' => null, // Will be updated after child quest is created
                ],
            ],
        ]);

        // Create child/derived quest
        $childQuest = Quest::create([
            'user_id' => $user->id,
            'title' => '[派生クエスト] 公式を扱うことができている状態なら、ブラックショールズにおける理解度が最大化している状態と言えるのでは？',
            'objective' => '公式を扱うことができている状態を最大化する',
            'status' => 'active',
            'parent_id' => $parentQuest->id,
            'definition_items' => [
                [
                    'id' => '1764932236258',
                    'content' => '公式を扱うことができている状態を最大化出来ている状態とは何か？',
                ],
            ],
            'collection_items' => [
                [
                    'id' => '1764931812370',
                    'content' => '公式を扱うことができている状態を最大化出来ている事例A',
                ],
                [
                    'id' => '1764931817382',
                    'content' => '公式を扱うことができている状態を最大化出来ている事例B',
                ],
                [
                    'id' => '1764931822621',
                    'content' => '公式を扱うことができている状態を最大化出来ている事例C',
                ],
            ],
            'hypothesis_items' => [],
        ]);

        // Update parent quest's hypothesis with child quest ID
        $parentQuest->update([
            'hypothesis_items' => [
                [
                    'id' => '1764931361518',
                    'content' => '○○している状態なら、ブラックショールズにおける理解度が最大化している状態と言えるのでは？',
                    'createdQuestId' => (string) $childQuest->id,
                ],
            ],
        ]);

        // Add some demo thought logs
        ThoughtLog::create([
            'user_id' => $user->id,
            'content' => 'ブラックショールズ方程式の導出を3回書き直した',
            'type' => 'success',
            'analysis' => '手を動かして導出することで、各項の意味が理解できた。特にリスク中立確率への変換部分が明確になった。',
            'outcome' => '数式は手で書いて導出すると理解が深まる。特に確率過程の変換は視覚的に追うと良い。',
            'tags' => ['学習法', '数学'],
            'linked_quest_id' => $parentQuest->id,
            'linked_item_id' => '1764931361518',
        ]);

        ThoughtLog::create([
            'user_id' => $user->id,
            'content' => '教科書を読むだけでは公式の意味が分からなかった',
            'type' => 'failure',
            'analysis' => '抽象的な説明だけでは、なぜその形になるのかが腑に落ちない。具体例が必要。',
            'outcome' => '次は具体的な数値例を使って計算してみる。実際のオプション価格で検証する。',
            'tags' => ['学習法'],
            'linked_quest_id' => $parentQuest->id,
            'linked_item_id' => null,
        ]);

        ThoughtLog::create([
            'user_id' => $user->id,
            'content' => 'Pythonで簡単なオプション価格計算を実装できた',
            'type' => 'success',
            'analysis' => 'コードに落とし込むことで、各パラメータ（ボラティリティ、金利、残存期間）の影響が体感できた。',
            'outcome' => '理論を実装に落とし込むと、パラメータの感度が直感的に分かる。シミュレーションは理解の強力なツール。',
            'tags' => ['実装', 'Python'],
            'linked_quest_id' => $childQuest->id,
            'linked_item_id' => null,
        ]);

        // Add demo knowledge assets
        KnowledgeAsset::create([
            'user_id' => $user->id,
            'title' => '数式理解のための手書き導出法',
            'content' => "複雑な数式を理解する際は、教科書を読むだけでなく、自分の手で導出を書き直すことが効果的。\n\n手順:\n1. 出発点となる前提を明確にする\n2. 各ステップを自分の言葉で説明しながら書く\n3. 分からない箇所は印をつけて後で調べる\n4. 最低3回は書き直す",
            'category' => 'reproducibility',
        ]);

        KnowledgeAsset::create([
            'user_id' => $user->id,
            'title' => 'ブラックショールズ方程式の構成要素',
            'content' => "ブラックショールズ方程式の理解に必要な概念:\n\n1. 幾何ブラウン運動 - 株価のモデル化\n2. 伊藤の補題 - 確率微分方程式の計算規則\n3. リスク中立確率 - 価格付けのための確率測度変換\n4. 偏微分方程式 - オプション価格の支配方程式\n5. 境界条件 - 満期時のペイオフ",
            'category' => 'definition',
        ]);

        KnowledgeAsset::create([
            'user_id' => $user->id,
            'title' => '理論学習における実装の重要性',
            'content' => "抽象的な理論を学ぶ際、コードで実装することで理解が深まる。\n\n効果:\n- パラメータの影響を直感的に把握できる\n- 境界条件や特殊ケースに気づける\n- 「動く」ことで達成感が得られ、モチベーション維持に繋がる\n\n注意点:\n- 最初は簡略化したバージョンから始める\n- 既存ライブラリとの結果比較で検証する",
            'category' => 'hypothesis',
        ]);

        $this->command->info('Demo data for CognitiveOS has been seeded successfully!');
    }
}
