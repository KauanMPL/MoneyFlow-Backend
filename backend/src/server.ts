
import "dotenv/config";

import cors from "cors";
import express from "express";

import { router } from "./routes";

const app = express();

app.use(cors());
app.use(express.json());

app.get("/health", (_req, res) => {
    return res.status(200).json({
        status: "online",
        application: "MoneyFlow API",
    });
});

app.use(router);

const PORT = Number(process.env.PORT) || 3333;

app.listen(PORT, () => {
    console.log(`MoneyFlow API rodando na porta ${PORT}`);
});
