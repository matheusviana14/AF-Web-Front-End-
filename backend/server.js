// Ele junta todas as peças (configuração, CORS, rotas e banco)
// e coloca o servidor para escutar na porta definida no .env


// Lê o arquivo .env e coloca os valores em process.env (PORT e MONGO_URI)
// Precisa vir PRIMEIRO, antes de qualquer código que use essas variáveis

require('dotenv').config();
const express = require('express'); // cria o servidor da API
const cors = require('cors'); // controla quem pode acessar a API
const conectarDB = require('./config/db'); // nossa função de conexão
const transacaoRoutes = require('./routes/transacaoRoutes'); // nossas rotas

// Cria a aplicação Express. "app" é o nosso servidor
const app = express();

// CORS: por segurança, o navegador bloqueia um site de chamar uma API
// que está em outro endereço. Como o Angular roda em localhost:4200 e a
// API em localhost:3000, precisamos autorizar o Angular explicitamente
// Aqui liberamos só a origem do Angular, e não o mundo todo
app.use(cors({ origin: 'http://localhost:4200', methods: ['GET','POST','PUT','PATCH','DELETE','OPTIONS'], allowedHeaders: ['Content-Type','Authorization'] }));

// Faz a API entender JSON no corpo das requisições.
// Sem isso, req.body chegaria vazio no POST e no PUT
app.use(express.json());

// Tudo que começar com /api/transacoes é enviado para o arquivo de rotas
app.use('/api/transacoes', transacaoRoutes);

// A porta vem do .env. Se não existir lá, usa 3000 como padrão
const PORT = process.env.PORT || 3000;


// Primeiro conecta no banco. Só DEPOIS de conectar liga o servidor,
// assim a API nunca fica no ar sem conseguir salvar dados
conectarDB().then(() => {
  app.listen(PORT, () => console.log(`API rodando na porta ${PORT}`));
});
