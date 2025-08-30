import calculadoraController from './controller/calculadoraController.js'
import boletimController from './controller/boletimController.js'
import geometriaController from './controller/geometriaController.js'  
import desafioController from './controller/desafioController.js'

export function adicionarRotas(api) {
  api.use(calculadoraController);
  api.use(boletimController);
  api.use(geometriaController);
  api.use(desafioController);
  

}
