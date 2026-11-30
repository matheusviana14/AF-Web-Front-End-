
// Aqui fica a LÓGICA de cada operação do CRUD.
// A rota só diz "chegou um POST", e o controller decide o que fazer:
// falar com o model (banco) e devolver a resposta.
//
// Em todas as funções:
//   req = a requisição que o Angular enviou (url, parâmetros, corpo JSON)
//   res = a resposta que vamos devolver para o Angular

const Transacao = require('../models/Transacao');


// READ (lista): GET /api/transacoes
// Aceita filtros opcionais na URL, ex: ?tipo=despesa&categoria=Lazer
exports.listar = async (req, res) => {
  try {

    // Começa com filtro vazio, que significa "traga tudo"
    const filtro = {};

    // Só adiciona cada filtro se ele foi enviado na URL
    if (req.query.tipo) filtro.tipo = req.query.tipo;
    if (req.query.categoria) filtro.categoria = req.query.categoria;

    // find(filtro) busca no banco. sort({ data: -1 }) ordena pela data,
    // da mais recente para a mais antiga (-1 = ordem decrescente)
    const itens = await Transacao.find(filtro).sort({ data: -1 });
    res.status(200).json(itens);
  } catch (erro) {
    res.status(500).json({ erro: erro.message });
  }
};

// READ (um só): GET /api/transacoes/:id
// O ":id" da rota chega aqui em req.params.id.
exports.buscarPorId = async (req, res) => {
  try {
    const item = await Transacao.findById(req.params.id);
    if (!item) return res.status(404).json({ erro: 'Transação não encontrada' });
    res.status(200).json(item);
  } catch (erro) {

    // Cai aqui quando o id tem formato inválido (ex: "abc"). Devolve 400
    res.status(400).json({ erro: erro.message });
  }
};

// CREATE: POST /api/transacoes
exports.criar = async (req, res) => {
  try {

    // req.body é o JSON enviado pelo Angular (graças ao express.json()
    // configurado no server.js). O create salva no banco e antes disso
    // confere todas as regras do schema (campos obrigatórios, tipo, valor).
    const nova = await Transacao.create(req.body);

    // 201 significa "criado". Devolvemos o registro já com o _id gerado.
    res.status(201).json(nova);
  } catch (erro) {

     // Se faltar campo ou algo for inválido, a validação falha e vem 400.
    res.status(400).json({ erro: erro.message });
  }
};

// UPDATE: PUT /api/transacoes/:id
exports.atualizar = async (req, res) => {
  try {
    const item = await Transacao.findByIdAndUpdate(
      req.params.id, // qual registro alterar
      req.body, // os novos dados 
      {
      // Por padrão o Mongoose devolveria o registro ANTES da alteração
      // Com 'after' ele devolve o registro já atualizado
      returnDocument: 'after',

      // Por padrão a atualização NÃO confere as regras do schema
      // runValidators liga essa conferência, igual ao que acontece no create
      runValidators: true,
    });
    if (!item) return res.status(404).json({ erro: 'Transação não encontrada' });
    res.status(200).json(item);
  } catch (erro) {
    res.status(400).json({ erro: erro.message });
  }
};

// DELETE: DELETE /api/transacoes/:id
exports.remover = async (req, res) => {
  try {
    // Busca pelo id e apaga. Se não achou nada, devolve null
    const item = await Transacao.findByIdAndDelete(req.params.id);
    
    if (!item) return res.status(404).json({ erro: 'Transação não encontrada' });

    // Respondemos com uma mensagem simples, sempre em JSON
    res.status(200).json({ mensagem: 'Transação removida' });
  } catch (erro) {
    res.status(400).json({ erro: erro.message });
  }
};
