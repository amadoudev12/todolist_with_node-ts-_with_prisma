import  express  from "express"
import route from "./routes/user.routes.js"
import routeTask from "./routes/task.route.js"
const app = express()
const port:number = 5000

app.use(express.json())
app.use(express.urlencoded({extended: true}))
app.use('/user',route)
app.use('/task',routeTask)
app.listen(port, ()=>console.log('le serveur est en marche'))