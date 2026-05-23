function ajustarStatus(campo, delta) {
    let inputId = campo === 'vidaAtual' ? 'in-vida-atual' : 'in-mana-atual';
    let inputEl = document.getElementById(inputId);
    
    if (!inputEl) return;

    let valorAtual = parseInt(inputEl.value) || 0;
    let novoValor = valorAtual + delta;
    
    inputEl.value = novoValor;
    
    salvarStatus(campo, novoValor);
}

async function salvarStatus(campo, valor) {
    const persoId = window.location.pathname.split('/').pop();
    const numValor = parseInt(valor) || 0;

    recalcularBarrasVisuais();

    try {
        await fetch(`/api/personagem/${persoId}/atualizar-status`, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ [campo]: numValor })
        });
    } catch (error) {
        console.error("Erro ao salvar status:", error);
    }
}

function recalcularBarrasVisuais() {
    let txtVidaMax = document.getElementById('txt-vida-max');
    let vidaAtual = parseInt(document.getElementById('in-vida-atual').value) || 0;
    let vidaMax = parseInt(txtVidaMax.dataset.max) || 1; 
    let vidaTemp = parseInt(document.getElementById('in-vida-temp').value) || 0;
    
    let pctVida = 0;
    let corVida = '#890000';
    let labelVida = 'Vida';
    let exibicaoMax = vidaMax;

    if (vidaAtual <= 0) {
        let limiteMorte = Math.max(10, Math.ceil(vidaMax / 2));
        exibicaoMax = `-${limiteMorte}`;
        pctVida = Math.min(100, (Math.abs(vidaAtual) / limiteMorte) * 100);
        corVida = '#550000';
        labelVida = 'Morrendo';
    } else {
        pctVida = Math.max(0, Math.min(100, (vidaAtual / vidaMax) * 100));
    }

    document.getElementById('barra-vida').style.background = `linear-gradient(90deg, ${corVida} ${pctVida}%, #222 ${pctVida}%)`;
    document.getElementById('txt-vida-label').innerText = labelVida;
    txtVidaMax.innerText = exibicaoMax;

    let boxVidaTemp = document.getElementById('box-vida-temp');
    boxVidaTemp.className = vidaTemp > 0 ? 'box-temp-vida preenchido' : 'box-temp-vida vazio';

    let manaAtual = parseInt(document.getElementById('in-mana-atual').value) || 0;
    let manaMax = parseInt(document.getElementById('txt-mana-max').innerText) || 1;
    let manaTemp = parseInt(document.getElementById('in-mana-temp').value) || 0;

    let pctMana = Math.max(0, Math.min(100, (manaAtual / manaMax) * 100));
    
    document.getElementById('barra-mana').style.background = `linear-gradient(90deg, #004489 ${pctMana}%, #222 ${pctMana}%)`;

    let boxManaTemp = document.getElementById('box-mana-temp');
    boxManaTemp.className = manaTemp > 0 ? 'box-temp-mana preenchido' : 'box-temp-mana vazio';
}

document.addEventListener("DOMContentLoaded", recalcularBarrasVisuais);

async function salvarDefesaOutros(valor) {
    const persoId = window.location.pathname.split('/').pop();
    const numValor = parseInt(valor) || 0;
    
    const agiEl = document.getElementById('defesa-agi-val');
    const equipEl = document.getElementById('defesa-equip-val');
    
    const agi = agiEl ? (parseInt(agiEl.innerText) || 0) : 0;
    const equip = equipEl ? (parseInt(equipEl.innerText) || 0) : 0;
    
    const novaTotal = 10 + agi + equip + numValor;
    
    const eqTotal = document.getElementById('defesa-eq-total');
    if (eqTotal) eqTotal.innerText = novaTotal;

    try {
        await fetch(`/api/personagem/${persoId}/atualizar-status`, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ 
                "defesa.bonusOutros": numValor, 
                "defesa.defesa": novaTotal 
            })
        });
    } catch (error) {
        console.error("Erro ao salvar defesa:", error);
    }
}

async function adicionarProficiencia(event) {
    if (event.key === 'Enter') {
        event.preventDefault();
        let input = document.getElementById('in-nova-proficiencia');
        let valor = input.value.trim();

        if (!valor) return;

        let lista = document.getElementById('lista-proficiencias');
        let span = document.createElement('span');
        span.className = 'proficiencia-tag';
        span.innerText = valor;
        
        span.onclick = function() { 
            this.remove(); 
            salvarListaProficiencias();
        };
        
        lista.appendChild(span);
        input.value = ''; 

        await salvarListaProficiencias();
    }
}

document.querySelectorAll('.proficiencia-tag').forEach(tag => {
    tag.onclick = function() {
        this.remove();
        salvarListaProficiencias();
    };
});

async function salvarListaProficiencias() {
    const persoId = window.location.pathname.split('/').pop();
    
    let tags = document.querySelectorAll('.proficiencia-tag');
    let profArray = [];
    tags.forEach(t => profArray.push(t.innerText));

    try {
        await fetch(`/api/personagem/${persoId}/atualizar-status`, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ proficiencias: profArray })
        });
    } catch (error) {
        console.error("Erro ao salvar proficiências:", error);
    }
}

function removerProficiencia(elemento, valor) {
    if (confirm(`Deseja remover a proficiência "${valor}"?`)) {
        elemento.remove();
        salvarListaProficiencias();
    }
}