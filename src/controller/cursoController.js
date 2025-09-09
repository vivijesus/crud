import * as repo from '../repository/cursoRepository.js';
import { getAuthentication } from '../utils/jwt.js'

import multer from'multer';
import { Router } from "express";
const endpoints = Router();

const autenticador = getAuthentication();


const upload = multer({ dest: 'public/storage' })

endpoints.put('/curso/:id/imagem', autenticador, upload.single('img'), async (req, resp) => {
  let caminho = req.file.path;
  let id = req.params.id;

  await repo.alterarImagemCurso(id, caminho);
  resp.send();
})


endpoints.get('/curso', autenticador, async (req, resp) => {
  let registros = await repo.listarCursos();
  resp.send(registros);
})


endpoints.get('/curso/filtro', autenticador, async (req, resp) => {
  let nome = req.query.nome;
  let registros = await repo.filtrarPorNome(nome);
  resp.send(registros);
})


endpoints.get('/curso/:id', async (req, resp) => {
  let id = Number(req.params.id);
  let registros = await repo.consultarCursos(id);
  resp.send(registros);
})



endpoints.post('/curso', autenticador, async (req, resp) => {
  let novoCurso = req.body;

  let id = await repo.inserirCurso(novoCurso);
  resp.send({ novoId: id });
})


endpoints.put('/curso/:id', autenticador, async (req, resp) => {
  let id = Number(req.params.id);
  let novosDados = req.body;

  await repo.alterarCurso(id, novosDados);
  resp.send();
})


endpoints.delete('/curso/:id', autenticador, async (req, resp) => {
  let id = Number(req.params.id);

  await repo.removerCurso(id);
  resp.send();
})




export default endpoints;