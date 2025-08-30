import { Router } from "express";
const endpoints = Router();
 
endpoints.get('/acai/venda/:acaiPequeno/:acaiMedio/:acaiGrande/:desconto', (req, resp) => {
  let acaiPequeno = Number(req.params.acaiPequeno);
  let acaiMedio = Number(req.params.acaiMedio);
  let acaiGrande = Number(req.params.acaiGrande);
  let desconto = Number(req.params.desconto);
  let valor = ((acaiPequeno * 12.50) + (acaiMedio * 15) + (acaiGrande * 17.50)) * (desconto / 100);
 
 
  resp.send({
    Total: valor,
  })
})
 
export default endpoints;