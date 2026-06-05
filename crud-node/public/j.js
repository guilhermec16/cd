// Pega o formulário pelo id "formAluno"
const form = document.getElementById("formAluno");
// Pega o elemento onde a lista de alunos será exibida
const listaAlunos = document.getElementById("listaAlunos");

// Pega o campo oculto do ID
const inputId = document.getElementById("id");
// Pega o campo de nome
const inputNome = document.getElementById("nome");
// Pega o campo de curso
const inputCurso = document.getElementById("curso");
// Pega o campo de idade
const inputIdade = document.getElementById("idade");

// Função para listar os alunos
async function listarAlunos() {
    // Faz uma requisição para buscar os alunos
    const resposta = await fetch("/alunos");
    // Converte a resposta para JSON
    const alunos = await resposta.json();

    // Limpa a lista antes de adicionar novamente
    listaAlunos.innerHTML = "";
    // Percorre cada aluno do array
    alunos.forEach(aluno => {
        // Adiciona uma linha na tabela para cada aluno
        listaAlunos.innerHTML += `
<tr>
<td>${aluno.nome}</td>
<td>${aluno.curso}</td>
<td>${aluno.idade}</td>
<td>
<button class="btn-editar" onclick="editarAluno(${aluno.id}, '${aluno.nome}', '${aluno.curso}', ${aluno.idade})">Editar</button>
<button class="btn-excluir" onclick="excluirAluno(${aluno.id})">Excluir</button>
</td>
</tr>`
    })
}

// Evento executado quando o formulário é enviado
form.addEventListener("submit", async function (event) {
    // Impede o recarregamento da página
    event.preventDefault();

    console.log(inputId)
    // Cria um objeto com os dados do formulário
    const aluno = {
        nome: inputNome.value,
        curso: inputCurso.value,
        idade: inputIdade.value
    }
    // Verifica se existe um ID preenchido
    if (inputId.value) {
        // Atualiza um aluno existente
        await fetch(`/alunos/${inputId.value}`, {
            method: "PUT",
            // Informa que os dados enviados são JSON
            headers: {
                "Content-Type": "application/json"
            },
            // Converte o objeto para JSON
            body: JSON.stringify(aluno)
        });

    } else {
        // Cadastra um novo aluno
        await fetch("/alunos", {
            method: "POST",
            // Informa que os dados enviados são JSON
            headers: {
                "Content-Type": "application/json"
            },
            // Converte o objeto para JSON
            body: JSON.stringify(aluno)
        })
    }
    // Limpa os campos do formulário
    form.reset()
    // Limpa o campo de ID
    inputId.value = ""
    // Atualiza a lista de alunos
    listarAlunos()
})

// Função para excluir um aluno
async function excluirAluno(id) {
    // Faz uma requisição DELETE para excluir o aluno
    await fetch(`/alunos/${id}`, {
        method: "DELETE"
    });
    // Atualiza a lista após excluir
    listarAlunos();
}
// Chama a função ao carregar a página
listarAlunos();

function editarAluno(id, nome, curso, idade) {

        inputId.value = id,
    inputNome.value = nome,
    inputCurso.value = curso,
    inputIdade.value = idade

}

listaAlunos()