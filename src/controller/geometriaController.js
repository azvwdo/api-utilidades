import { Router } from "express";
const endpoints = Router();

endpoints.get('/geometria/area/:base/:altura', (req, resp) => {
  let base = Number(req.params.base);
  let altura = Number(req.params.altura);
  let a = base * altura;

  resp.send({
    Area: a
  })
})

export default endpoints;