async function consultar() {
    const cnpj = document.getElementById('cnpj').value.replace(/\D/g, '');
    const resDiv = document.getElementById('resultado');
    
    if (!cnpj) {
        alert("Por favor, insira um CNPJ.");
        return;
    }

    resDiv.style.display = "block";
    resDiv.className = "";
    resDiv.innerText = "Consultando...";

    const proxy = "https://cors-anywhere.herokuapp.com/";
    const url = `${proxy}https://receitaws.com.br/v1/cnpj/${cnpj}`;

    try {
        const response = await fetch(url, { headers: { 'Accept': 'application/json' } });

        if (response.status === 429) {
            resDiv.className = "erro";
            resDiv.innerHTML = "<b>Limite excedido (Erro 429):</b> Você realizou muitas consultas. Aguarde 1 minuto.";
        } else if (response.status === 403) {
            resDiv.className = "erro";
            resDiv.innerHTML = "<b>Acesso Bloqueado:</b> <a href='https://cors-anywhere.herokuapp.com/corsdemo' target='_blank'>Clique aqui para liberar o proxy temporariamente</a>.";
        } else if (response.ok) {
            const d = await response.json();
            resDiv.innerHTML = `
                <p><span class="label">Razão Social:</span><br>${d.nome}</p>
                <p><span class="label">Nome Fantasia:</span><br>${d.fantasia || 'N/A'}</p>
                <p><span class="label">Situação:</span><br>${d.situacao}</p>
                <p><span class="label">Abertura:</span><br>${d.abertura}</p>
                <p><span class="label">Atividade:</span><br>${d.atividade_principal[0].text}</p>
                <p><span class="label">Endereço:</span><br>${d.logradouro}, ${d.numero} - ${d.municipio}/${d.uf}</p>
            `;
        } else {
            resDiv.className = "erro";
            resDiv.innerText = "Erro ao consultar. Status: " + response.status;
        }
    } catch (error) {
        resDiv.className = "erro";
        resDiv.innerText = "Erro de conexão. Verifique sua internet.";
    }
}