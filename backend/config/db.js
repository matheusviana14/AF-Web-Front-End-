// Este arquivo cuida somente da conexão com o banco de dados

// Mongoose é a biblioteca que "conversa" com o MongoDB pelo Node
const mongoose = require('mongoose');


// Função que tenta conectar no MongoDB (no nosso caso, o Atlas na nuvem)
// É "async" porque conectar demora um pouco e precisamos esperar (await)
module.exports = async function conectarDB() {
  try {

    // process.env.MONGO_URI vem do arquivo .env
    // Assim a senha do banco nunca fica escrita dentro do código
    await mongoose.connect(process.env.MONGO_URI);
    console.log('MongoDB conectado');
  } catch (erro) {

    // Se não conectar, mostramos o motivo e encerramos o programa
    console.error('Erro ao conectar no MongoDB:', erro.message);
    process.exit(1);
  }
};
