let tarefas = [];

function adicionarTarefa() {
    const nome = document.getElementById("tarefa").value;
    const horas = document.getElementById("horas").value;
    const valorHora = document.getElementById("valorHoraTarefa").value;
    const urgencia = document.getElementById("urgencia").value;

    if (nome === "" || horas === "" || valorHora === "") {
        alert("Por favor, preencha todos os campos!");
        return;
    }

    tarefas.push({
        nome,
        horas: Number(horas),
        valorHora: Number(valorHora),
        multiplicadorUrgencia: Number(urgencia)
    });

    atualizarLista();

    // Limpa os campos após adicionar
    document.getElementById("tarefa").value = "";
    document.getElementById("horas").value = "";
    document.getElementById("valorHoraTarefa").value = "";
    document.getElementById("urgencia").value = "1";
}

function atualizarLista() {
    const lista = document.getElementById("lista");
    lista.innerHTML = "";

    if (tarefas.length === 0) {
        lista.innerHTML = '<li class="empty-msg">Nenhuma tarefa adicionada.</li>';
        return;
    }

    tarefas.forEach((t, index) => {
        const li = document.createElement("li");
        let txtUrgencia = t.multiplicadorUrgencia === 1.2 ? "Urgente" : t.multiplicadorUrgencia === 1.5 ? "Muito Urgente" : "Normal";
        
        li.innerHTML = `
            <strong>${t.nome}</strong> - ${t.horas}h (R$ ${t.valorHora}/h) | 
            <span>Prazo: ${txtUrgencia}</span>
        `;
        lista.appendChild(li);
    });
}

function gerarOrcamento() {
    if (tarefas.length === 0) {
        alert("Adicione pelo menos uma tarefa antes de gerar o orçamento!");
        return;
    }

    // Mostra a seção de orçamento
    document.getElementById("orcamento").style.display = "block";

    const resumo = document.getElementById("resumo-tabela");
    resumo.innerHTML = "";
    let totalGeral = 0;

    tarefas.forEach(t => {
        const valorBase = t.horas * t.valorHora;
        const valorComUrgencia = valorBase * t.multiplicadorUrgencia;
        const valorFinalTarefa = valorComUrgencia * 0.95; // Deduzindo 5%

        totalGeral += valorFinalTarefa;

        let txtUrgencia = t.multiplicadorUrgencia === 1.2 ? "Urgente" : t.multiplicadorUrgencia === 1.5 ? "M. Urgente" : "Padrão";

        const tr = document.createElement("tr");
        tr.innerHTML = `
            <td>${t.nome}</td>
            <td>${txtUrgencia}</td>
            <td>${t.horas}h</td>
            <td>R$ ${valorFinalTarefa.toFixed(2)}</td>
        `;
        resumo.appendChild(tr);
    });

    document.getElementById("total").textContent = `R$ ${totalGeral.toFixed(2)}`;
    document.getElementById("data-emissao").textContent = `Emitido em: ${new Date().toLocaleDateString('pt-br')}`;
    
    // Rola a página até o orçamento automaticamente
    document.getElementById("orcamento").scrollIntoView({ behavior: 'smooth' });
}

function voltar() {
    // Esconde o orçamento e limpa a lista para um novo cálculo
    document.getElementById("orcamento").style.display = "none";
    tarefas = [];
    atualizarLista();
}