// Arquivo para direcionar o tráfego

const router = require('express').Router();
const ctrl = require('../controllers/transacaoController');

router.get('/', ctrl.listar);
router.get('/:id', ctrl.buscarPorId);
router.post('/', ctrl.criar);
router.put('/:id', ctrl.atualizar);
router.delete('/:id', ctrl.remover);

module.exports = router;
