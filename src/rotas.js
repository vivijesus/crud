import express from 'express'
import cursoController from './controller/cursoController.js'



export function adicionarRotas(api) {
  api.use(cursoController);

  api.use('/public/storage', express.static('public/storage'))
}
