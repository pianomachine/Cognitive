<?php

use App\Http\Controllers\CognitiveController;
use App\Http\Controllers\KnowledgeAssetController;
use App\Http\Controllers\QuestController;
use App\Http\Controllers\ThoughtLogController;
use Illuminate\Support\Facades\Route;
use Inertia\Inertia;
use Laravel\WorkOS\Http\Middleware\ValidateSessionWithWorkOS;

Route::get('/', function () {
    return Inertia::render('welcome');
})->name('home');

Route::middleware([
    'auth',
    ValidateSessionWithWorkOS::class,
])->group(function () {
    Route::get('dashboard', function () {
        return Inertia::render('dashboard');
    })->name('dashboard');

    // CognitiveOS Routes
    Route::prefix('cognitive')->name('cognitive.')->group(function () {
        Route::get('/', [CognitiveController::class, 'dashboard'])->name('dashboard');
        Route::get('/quests', [CognitiveController::class, 'quests'])->name('quests');
        Route::get('/quests/{quest}', [CognitiveController::class, 'questDetail'])->name('quests.show');
        Route::get('/logger', [CognitiveController::class, 'logger'])->name('logger');
        Route::get('/assets', [CognitiveController::class, 'assets'])->name('assets');
    });

    // API Routes for CognitiveOS
    Route::prefix('api')->group(function () {
        // Quests
        Route::post('quests', [QuestController::class, 'store']);
        Route::put('quests/{quest}', [QuestController::class, 'update']);
        Route::delete('quests/{quest}', [QuestController::class, 'destroy']);

        // Thought Logs
        Route::post('thought-logs', [ThoughtLogController::class, 'store']);
        Route::delete('thought-logs/{thoughtLog}', [ThoughtLogController::class, 'destroy']);

        // Knowledge Assets
        Route::post('knowledge-assets', [KnowledgeAssetController::class, 'store']);
        Route::put('knowledge-assets/{knowledgeAsset}', [KnowledgeAssetController::class, 'update']);
        Route::delete('knowledge-assets/{knowledgeAsset}', [KnowledgeAssetController::class, 'destroy']);
    });
});

require __DIR__.'/settings.php';
require __DIR__.'/auth.php';
