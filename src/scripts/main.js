const tarefas = [
    "Estudar JavaScript",
    "Treinar",
    "Ler 20 páginas"
];

function adicionarTarefa(tarefa) {
    tarefas.push(tarefa);
    console.log(`Tarefa "${tarefa}" adicionada.`);
}

function listarTarefas() {
    console.log("=== Lista de Tarefas ===");

    tarefas.forEach((tarefa, indice) => {
        console.log(`${indice + 1}. ${tarefa}`);
    });
}

function removerUltimaTarefa() {
    const removida = tarefas.pop();

    console.log(`Tarefa removida: ${removida}`);
}

listarTarefas();

adicionarTarefa("Organizar os estudos");

removerUltimaTarefa();

listarTarefas();