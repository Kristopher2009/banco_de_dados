let resposta = document.getElementById('res')
let btnCadastrar = document.getElementById('btnCadastrar')

btnCadastrar.addEventListener('click', (e) => {
    e.preventDefault()

    let nome = document.getElementById('nome').value
    let marca = document.getElementById('marca').value
    let porte = document.getElementById('porte').value
    let anoFab = Number(document.getElementById('anoFab').value)
    let precoCusto = Number(document.getElementById('precoCusto').value)

    const valores = {
        nome: nome,
        marca: marca,
        porte: porte,
        anoFab: anoFab,
        precoCusto: precoCusto
    }

    fetch('http://localhost:3000/trator', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(valores)

    })
        .then(res => res.json())
        .then(dados => {
            resposta.innerHTML = ''
            resposta.innerHTML += `${dados.message}`
        })
        .catch((err) => {
            console.error('Erro ao cadastrar o banco de dados!', err)
        })
})


