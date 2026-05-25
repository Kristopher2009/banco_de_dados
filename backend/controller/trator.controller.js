const Trator = require('../models/Trator')

const cadastrar = async(req,res)=>{
    const valores = req.body
    console.log(valores)

    let precoFinal = 0

    if(valores.porte === 'pequeno'){
        precoFinal = valores.precoCusto * 1.18
    }else if(valores.porte === 'medio'){
        precoFinal = valores.precoCusto * 1.24
    }else if(valores.porte === 'grande'){
        precoFinal = valores.precoCusto * 1.32
    }

    const valores2 = {
        nome: valores.nome,
        marca: valores.marca,
        porte: valores.porte,
        anoFab: valores.anoFab,
        precoCusto: valores.precoCusto,
        precoFinal: precoFinal
    }

    try{
        await Trator.create(valores2)
        res.status(200).json({message: 'Sucesso ao Cadastrar os Dados!!!'})
    }catch(err){
        res.status(500).json({message: 'Erro ao Cadastrar os Dados!!'})
        console.error( 'Erro ao Cadastrar os Dados!!', err)
    }
}

    module.exports = { cadastrar }



