import express from 'express'
import { dbConnect } from './src/config/dbConnect.js'
import todoRoute from './src/routes/todoRoute.js'

const app = express()
const port = 5000


app.use(express.json())
app.use('/', todoRoute)

dbConnect()

app.listen(port, ()=>{
    console.log(`Server running at port ${port}`);
})

//server -> db -> server -> model(schema) -> controller(functions) -> route(apis) -> server
