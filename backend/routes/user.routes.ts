import {Router} from "express"
import { createUser, login } from "../controller/user.controller.js"
const route = Router()
route.post('/',createUser)
route.post('/login',login)

export default route