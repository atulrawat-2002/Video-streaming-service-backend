import express from "express";
import v1Router from "./v1/index.js";

const apiRoutes = express.Router();

apiRoutes.use('/v1', v1Router);

export default apiRoutes;