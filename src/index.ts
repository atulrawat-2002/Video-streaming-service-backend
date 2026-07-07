import express from "express";
import type {Express } from "express";
import { PORT } from "./configs/server.config.js";
import apiRoutes from "./routes/index.js";


const app: Express = express();

app.use('/api', apiRoutes);

app.listen(PORT, () => {
    console.log("App is listening on port no. ", 3000);
})