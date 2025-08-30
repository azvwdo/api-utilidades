import { adicionarRotas } from './rotas.js';

import 'dotenv/config'
import cors from 'cors'
import express from 'express'

const api = express();
api.use(express.json());
api.use(cors());

adicionarRotas(api);

const PORT = process.env.PORT;
api.listen(PORT, () => console.log("\x1b[34m✔ API subiu na porta " + PORT + "\x1b[0m"));
