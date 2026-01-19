<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    /**
     * Run the migrations.
     */
    public function up(): void
    {
        Schema::create('carros', function (Blueprint $table) {
        $table->id(); // ID do carro (Auto-incremento)
        $table->string('nome');
        $table->string('marca');
        $table->string('modelo');
        $table->decimal('valor', 10, 2); // 10 dígitos no total, 2 decimais
        $table->integer('ano');
        $table->timestamps(); // Cria as colunas created_at e updated_at
    });
    }

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        Schema::dropIfExists('carros');
    }
};
