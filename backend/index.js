const express = require('express')
const app = express()
const cors = require('cors')

const hostname = 'localhost'
const PORT = 3000

const tratorController = require('./controller/trator.controller')
const conn = require('./db/conn')

// ----- MIDDLEWARE

app.use(express.urlencoded({extended: true}))
app.use(express.json())
app.use(cors())

// ------- ROTAS
app.post('/trator', tratorController.cadastrar)

// ------ Server

conn.sync()
.then(()=>{
    app.listen(PORT,hostname,()=>{
        console.log(`Servidor rodando em http://${hostname}:${PORT}`)
    })
})
.catch((err)=>{
    console.log('Erro de Conexão com o Banco de Dados!',err)
})