import { Router } from "express";
import { trainController } from "./train.controller.js";

export const trainRouter = Router();

trainRouter.get("/", trainController.listByOperator);
trainRouter.get("/:id", trainController.getOne);
trainRouter.post("/", trainController.create);
