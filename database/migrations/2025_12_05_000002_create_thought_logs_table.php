<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public function up(): void
    {
        Schema::create('thought_logs', function (Blueprint $table) {
            $table->id();
            $table->foreignId('user_id')->constrained()->onDelete('cascade');
            $table->text('content');
            $table->enum('type', ['success', 'failure']);
            $table->text('analysis')->nullable();
            $table->text('outcome');
            $table->json('tags')->default('[]');
            $table->foreignId('linked_quest_id')->nullable()->constrained('quests')->onDelete('set null');
            $table->string('linked_item_id')->nullable();
            $table->timestamps();
        });
    }

    public function down(): void
    {
        Schema::dropIfExists('thought_logs');
    }
};
