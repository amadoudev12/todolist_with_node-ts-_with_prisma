import { Router } from "express";
import authorizeToken from "../verifyToken/verifyToken.js";
import { createTask, getTasksByIdUser } from "../controller/task.controller.js";
const routeTask = Router()
routeTask.get('/',authorizeToken,getTasksByIdUser)
routeTask.post('/',authorizeToken,createTask)
export default routeTask