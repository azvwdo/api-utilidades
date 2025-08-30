import { Router } from "express";
const endpoints = Router();

endpoints.get('/calculadora/somar/:n1/:n2', (req, resp) => {
  let n1 = Number(req.params.n1);
let n2 = Number(req.params.n2);
  let s = n1 + n2;

  resp.send({
    soma: s
})
})


endpoints.get('/calculadora/subtrair', (req, resp) => {
  let n1 = Number(req.query.numero1);
  let n2 = Number(req.query.numero2);
  let s = n1 - n2;

  resp.send({
    subtrair: s
  })
})



endpoints.post('/calculadora/multiplicar', (req, resp) => {
  let param = req.body;

  let m = param.num1 * param.num2;

  resp.send({
    multiplicacao: m
  })
})




export default endpoints;
