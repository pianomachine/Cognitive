<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public function up(): void
    {
        Schema::create('quests', function (Blueprint $table) {
            $table->id();
            $table->foreignId('user_id')->constrained()->onDelete('cascade');
            $table->string('title');
            $table->text('objective')->nullable();
            $table->enum('status', ['active', 'completed'])->default('active');
            $table->foreignId('parent_id')->nullable()->constrained('quests')->onDelete('cascade');
            $table->json('definition_items')->default('[]');
            $table->json('collection_items')->default('[]');
            $table->json('hypothesis_items')->default('[]');
            $table->timestamps();
        });
    }

    public function down(): void
    {
        Schema::dropIfExists('quests');
    }
};
