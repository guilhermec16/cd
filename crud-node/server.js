// Importa a biblioteca Express
const express = require("express")

// Importa o arquivo que contém os dados dos alunos
const alunos = require("./dados")

// Cria uma aplicação Express
const app = express()

// Define a porta onde o servidor irá rodar
const PORT = 3067

// Permite que a aplicação receba dados em formato JSON
app.use(express.json())

// Permite acessar arquivos da pasta "public"
app.use(express.static("public"))

// Rota GET para listar todos os alunos
app.get("/alunos", (req, res) => {

    // Retorna o array de alunos em formato JSON
    res.json(alunos)

})

// Rota POST para cadastrar um novo aluno
app.post("/alunos", (req, res) => {

    // Cria um novo objeto aluno
    const novoAluno = {

        // Gera um ID único baseado na data atual
        id: Date.now(),

        // Recebe o nome enviado pelo cliente
        nome: req.body.nome,

        // Recebe o curso enviado pelo cliente
        curso: req.body.curso,

        // Recebe a idade enviada pelo cliente
        idade: req.body.idade
    }

    // Adiciona o novo aluno ao array
    alunos.push(novoAluno)

    // Retorna o aluno criado
    res.json(novoAluno)

})

// Rota PUT para atualizar um aluno existente
app.put("/alunos/:id", (req, res) => {

    // Converte o ID recebido pela URL para número
    const id = Number(req.params.id)

    // Procura o aluno com o ID informado
    const aluno = alunos.find(a => a.id === id)
  console.log("kkkk")
    // Verifica se o aluno foi encontrado
    if (!aluno) {

        // Retorna erro 404 caso não encontre
        return res.status(404).json({
            mensagem: "Aluno não encontrado"
        })
    }

    // Atualiza o nome do aluno
    aluno.nome = req.body.nome

    // Atualiza o curso do aluno
    aluno.curso = req.body.curso

    // Atualiza a idade do aluno
    aluno.idade = req.body.idade

    // Retorna os dados atualizados
    res.json(aluno)

})

// Rota DELETE para excluir um aluno
app.delete("/alunos/:id", (req, res) => {

    // Converte o ID da URL para número
    const id = Number(req.params.id)

    // Procura o índice do aluno no array
    const indice = alunos.findIndex(a => a.id === id)

    // Verifica se o aluno existe
    if (indice === -1) {

        // Retorna erro 404 se não encontrar
        return res.status(404).json({
            mensagem: "Aluno não encontrado"
        })
    }

    // Remove o aluno do array
    alunos.splice(indice, 1)

    // Retorna mensagem de sucesso
    res.json({
        mensagem: "Aluno excluído com sucesso"
    })

})

// Inicia o servidor na porta definida
app.listen(PORT, () => {

    // Mostra uma mensagem no terminal informando que o servidor está funcionando
    console.log(`Servidor rodando em http://localhost:${PORT}`)

})