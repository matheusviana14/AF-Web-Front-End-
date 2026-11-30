
// O model descreve COMO é uma movimentação financeira (receita ou despesa)
// e quais regras ela precisa respeitar antes de ser salva no banco

const mongoose = require('mongoose');

// Schema = o "molde" do documento. Cada campo tem um tipo e regras
const transacaoSchema = new mongoose.Schema(
  {
    // Texto livre, ex: "Mercado". "required" obriga a preencher
    // "trim" remove espaços sobrando no começo e no fim
    descricao: { type: String, required: true, trim: true },

    // "enum" limita os valores aceitos: só pode ser 'receita' ou 'despesa'
    // Isso evita dados errados no banco e ajuda no cálculo do saldo
    tipo: { type: String, enum: ['receita', 'despesa'], required: true },

    // Categoria da movimentação (Alimentação, Transporte, Lazer...)
    // É ela que usamos no front para filtrar e colorir
    categoria: { type: String, required: true },

    // Valor em reais. "min: 0.01" impede valor zero ou negativo
    // O tipo (receita ou despesa) é que diz se soma ou subtrai do saldo
    valor: { type: Number, required: true, min: 0.01 },

     // Data em que a movimentação aconteceu
    data: { type: Date, required: true },
  },

  // timestamps: true cria sozinho os campos createdAt (quando foi criado)
  // e updatedAt (quando foi alterado pela última vez)
  { timestamps: true }
);

// Cria o model "Transacao" a partir do schema e exporta para os
// controllers usarem. É por ele que fazemos create, find, update e delete
module.exports = mongoose.model('Transacao', transacaoSchema);
