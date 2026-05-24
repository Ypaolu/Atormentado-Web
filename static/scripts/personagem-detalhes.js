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

async function salvarProficienciasLinha(valor) {
    const persoId = window.location.pathname.split('/').pop();
    
    let profArray = valor.split(',')
                         .map(p => p.trim())
                         .filter(p => p !== '');
    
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

async function salvarResistenciasLinha(valor) {
    const persoId = window.location.pathname.split('/').pop();
    
    let resisArray = valor.split(',')
                          .map(r => r.trim())
                          .filter(r => r !== '');
    
    try {
        await fetch(`/api/personagem/${persoId}/atualizar-status`, { 
            method: 'POST', 
            headers: { 'Content-Type': 'application/json' }, 
            body: JSON.stringify({ resistencias: resisArray }) 
        });
    } catch (error) { 
        console.error("Erro ao salvar resistências:", error); 
    }
}

async function salvarImunidadesLinha(valor) {
    const persoId = window.location.pathname.split('/').pop();
    
    let imunArray = valor.split(',')
                          .map(i => i.trim())
                          .filter(i => i !== '');
    
    try {
        await fetch(`/api/personagem/${persoId}/atualizar-status`, { 
            method: 'POST', 
            headers: { 'Content-Type': 'application/json' }, 
            body: JSON.stringify({ imunidades: imunArray }) 
        });
    } catch (error) { 
        console.error("Erro ao salvar imunidades:", error); 
    }
}

function ajustarAlturaTextarea(el) {
    el.style.height = 'auto';
    el.style.height = el.scrollHeight + 'px'; 
}

document.addEventListener("DOMContentLoaded", () => {
    const txtArea = document.getElementById('in-proficiencias');
    if (txtArea) ajustarAlturaTextarea(txtArea);
});

async function salvarListaCondicoes() {
    const persoId = window.location.pathname.split('/').pop();
    let tags = document.querySelectorAll('.condicao-tag');
    let condArray = [];
    tags.forEach(t => condArray.push(t.textContent));

    try {
        await fetch(`/api/personagem/${persoId}/atualizar-status`, { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ condicoes: condArray }) });
    } catch (error) { console.error(error); }
}


document.querySelectorAll('.condicao-tag').forEach(tag => {
    tag.onclick = function() {
        this.remove();
        salvarListaCondicoes();
    };
});

function removerCondicao(elemento, valor) {
    if (confirm(`Deseja remover a condição "${valor}"?`)) {
        elemento.remove();
        salvarListaCondicoes();
    }
}

let editandoAtributos = false;

window.toggleEditAtributos = async function() {
    const btn = document.getElementById('btn-edit-attr');
    const spans = document.querySelectorAll('.attr-val');
    const inputs = document.querySelectorAll('.attr-input');
    
    if (!editandoAtributos) {
        editandoAtributos = true;
        btn.innerHTML = '<i class="fa-solid fa-check" style="color: #4CAF50;"></i>';
        
        spans.forEach(span => span.style.display = 'none');
        inputs.forEach(input => input.style.display = 'block');
    } else {
        editandoAtributos = false;
        btn.innerHTML = '<i class="fa-solid fa-pencil"></i>';
        
        const atributosAtualizados = {
            "atributos.força": parseInt(document.getElementById('in-attr-forca').value) || 0,
            "atributos.destreza": parseInt(document.getElementById('in-attr-destreza').value) || 0,
            "atributos.constituição": parseInt(document.getElementById('in-attr-constituicao').value) || 0,
            "atributos.inteligência": parseInt(document.getElementById('in-attr-inteligencia').value) || 0,
            "atributos.sabedoria": parseInt(document.getElementById('in-attr-sabedoria').value) || 0,
            "atributos.carisma": parseInt(document.getElementById('in-attr-carisma').value) || 0
        };

        const mapIdParaChave = {
            'span-attr-forca': 'atributos.força', 'span-attr-destreza': 'atributos.destreza',
            'span-attr-constituicao': 'atributos.constituição', 'span-attr-inteligencia': 'atributos.inteligência',
            'span-attr-sabedoria': 'atributos.sabedoria', 'span-attr-carisma': 'atributos.carisma'
        };

        spans.forEach(span => {
            let key = mapIdParaChave[span.id];
            if(key) {
                span.textContent = atributosAtualizados[key];
                span.style.display = 'block';
            }
        });
        inputs.forEach(input => input.style.display = 'none');

        const spanAgiDefesa = document.getElementById('defesa-agi-val');
        if (spanAgiDefesa) {
            spanAgiDefesa.innerText = atributosAtualizados["atributos.destreza"];
            const valOutros = document.getElementById('in-defesa-outros').value;
            salvarDefesaOutros(valOutros); 
        }

        const persoId = window.location.pathname.split('/').pop();
        try {
            await fetch(`/api/personagem/${persoId}/atualizar-status`, {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify(atributosAtualizados)
            });
        } catch (error) { console.error("Erro ao salvar atributos", error); }
    }
};

window.rolarAtributo = async function(nomeExibicao, attrKey) {
    if (editandoAtributos) return; 

    const campId = document.getElementById('hidden-campanha-id')?.value;
    const persoNome = document.getElementById('hidden-perso-nome')?.value || 'Desconhecido';
    
    const valor = parseInt(document.getElementById('span-attr-' + attrKey).textContent) || 0;

    const d20 = Math.floor(Math.random() * 20) + 1;
    const total = d20 + valor;
    const sinal = valor >= 0 ? '+' : '';
    
    const expressao = `1d20${sinal}${Math.abs(valor)}`;
    const detalheText = `${sinal} [${d20}] ${sinal} ${Math.abs(valor)} = ${total}`;

    Swal.fire({
        title: `Teste de ${nomeExibicao}`,
        html: `<div style="font-size: 3rem; font-weight: bold; color: white;">${total}</div>
               <div style="color: #aaa; font-size: 1.1rem; margin-top: 10px;">(D20: ${d20}) ${sinal} ${Math.abs(valor)}</div>`,
        background: '#111',
        color: '#fff',
        confirmButtonColor: '#890000',
        confirmButtonText: 'Fechar'
    });

    if (campId && campId.trim() !== '') {
        const agora = new Date();
        const dataStr = `${String(agora.getDate()).padStart(2, '0')}/${String(agora.getMonth() + 1).padStart(2, '0')}/${agora.getFullYear()} ${String(agora.getHours()).padStart(2, '0')}:${String(agora.getMinutes()).padStart(2, '0')}:${String(agora.getSeconds()).padStart(2, '0')}`;
        
        const pacote = {
            nome: `Teste de ${nomeExibicao}`,
            personagem: persoNome,
            detalhes: `${expressao}: ${detalheText}`,
            timestamp: dataStr
        };

        try {
            await fetch(`/api/campanha/${campId}/rolagem`, {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify(pacote)
            });
        } catch (error) {
            console.error("Erro ao mandar rolagem pro histórico:", error);
        }
    }
};

const listaTamanhos = ['Médio', 'Minúsculo', 'Pequeno', 'Grande', 'Enorme', 'Colossal'];

const descricoesTamanho = {
    'Médio': 'Sem modificador. Alcance: 1,5m.',
    'Minúsculo': '+5 em testes de Furtividade, -5 em manobras de combate. Alcance: 1,5m. Armas reduzidas (1 passo de dano a menos).',
    'Pequeno': '+2 em testes de Furtividade, -2 em manobras de combate. Alcance: 1,5m.',
    'Grande': '+2 em testes de Furtividade, +2 em manobras de combate. Alcance: 3m. Armas aumentadas (1 passo a mais de dano).',
    'Enorme': '-5 em testes de Furtividade, +5 em manobras de combate. Alcance: 4,5m. Armas aumentadas (1 passo a mais de dano).',
    'Colossal': '-10 em testes de Furtividade, +10 em manobras de combate. Alcance: 5m. Armas gigantes (2 passos a mais de dano).'
};

function obterDescricaoTamanho(tam) { return descricoesTamanho[tam] || descricoesTamanho['Médio']; }

async function selecionarTamanho(novoTamanho) {
    document.getElementById('texto-tamanho').innerText = novoTamanho;
    document.getElementById('input-tamanho').value = novoTamanho;
    document.getElementById('tooltip-tamanho').innerText = descricoesTamanho[novoTamanho];
    document.getElementById('dropdown-tamanho').style.display = 'none';
    
    const persoId = window.location.pathname.split('/').pop();
    await fetch(`/api/personagem/${persoId}/atualizar-status`, {
        method: 'POST',
        headers: {'Content-Type': 'application/json'},
        body: JSON.stringify({ tamanho: novoTamanho })
    });
}

function toggleDropdownTamanho(event) {
    const dropdown = document.getElementById('dropdown-tamanho');
    
    if (dropdown.innerHTML.trim() === '') {
        listaTamanhos.forEach(tam => {
            const div = document.createElement('div');
            div.className = 'dropdown-item';
            div.innerText = tam;
            div.style.padding = '8px';
            div.style.cursor = 'pointer';
            div.style.color = 'white';
            div.onmouseover = () => div.style.backgroundColor = '#333';
            div.onmouseout = () => div.style.backgroundColor = 'transparent';
            div.onclick = () => selecionarTamanho(tam);
            dropdown.appendChild(div);
        });
    }

    dropdown.style.display = dropdown.style.display === 'none' ? 'block' : 'none';
    event.stopPropagation();
}

document.addEventListener('click', () => {
    document.getElementById('dropdown-tamanho').style.display = 'none';
});

function mudarAbaEsq(aba) {
    document.querySelectorAll('.tab-btn').forEach(btn => btn.classList.remove('active'));
    document.querySelectorAll('.tab-content').forEach(content => content.style.display = 'none');
    
    document.getElementById(`btn-${aba}`).classList.add('active');
    document.getElementById(`aba-${aba}`).style.display = 'flex';
}

async function toggleTreinoPericiaDOM(nome) {
    const safeId = nome.replace(/[\*\+]/g, '');
    const spanNome = document.getElementById('nome-' + safeId);
    spanNome.dataset.treinada = spanNome.dataset.treinada === 'true' ? 'false' : 'true';
    await salvarPericiaCompleta(nome, true); 
}

async function salvarAtributoPericiaDOM(nome) {
    await salvarPericiaCompleta(nome, true);
}

async function salvarOutrosPericiaDOM(nome, baseCalculo) {
    const safeId = nome.replace(/[\*\+]/g, '');
    const inputOutros = document.getElementById('outros-' + safeId);
    const spanTotal = document.getElementById('total-' + safeId);
    
    if(spanTotal) {
        spanTotal.innerText = baseCalculo + (parseInt(inputOutros.value) || 0);
    }
    await salvarPericiaCompleta(nome, false); 
}

async function salvarPericiaCompleta(nome, recarregar = false) {
    const persoId = window.location.pathname.split('/').pop();
    const safeId = nome.replace(/[\*\+]/g, '');
    
    const spanNome = document.getElementById('nome-' + safeId);
    const selectAttr = document.getElementById('attr-' + safeId);
    const inputOutros = document.getElementById('outros-' + safeId);
    
    const novosDados = {
        treinada: spanNome.dataset.treinada === 'true',
        atributo: selectAttr.value,
        outros: parseInt(inputOutros.value) || 0
    };

    try {
        await fetch(`/api/personagem/${persoId}/atualizar-status`, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ 
                atualizarPericia: {
                    nome: nome,
                    dados: novosDados
                }
            })
        });
        if (recarregar) { window.location.reload(); }
    } catch (error) {
        console.error("Erro ao salvar perícia:", error);
    }
}

async function rolarTestePericia(nomePericia, totalEstatico) {
    const campId = document.getElementById('hidden-campanha-id')?.value;
    const persoNome = document.getElementById('hidden-perso-nome')?.value || 'Desconhecido';
    
    const idTotal = 'total-' + nomePericia.replace(/[\*\+]/g, '');
    const spanTotal = document.getElementById(idTotal);
    let totalReal = totalEstatico;
    if(spanTotal) {
        totalReal = parseInt(spanTotal.innerText) || totalEstatico;
    }

    const d20 = Math.floor(Math.random() * 20) + 1;
    const resultado = d20 + totalReal;
    const sinal = totalReal >= 0 ? '+' : '';
    
    let cor = '#890000';
    if (d20 === 20) cor = 'green';
    if (d20 === 1) cor = 'red';

    Swal.fire({
        title: `Teste de ${nomePericia}`,
        html: `<div style="font-size: 3rem; font-weight: bold; color: ${cor};">${resultado}</div>
               <div style="color: #aaa; font-size: 1.1rem; margin-top: 10px;">[${d20}] ${sinal} ${totalReal}</div>`,
        background: '#111',
        color: '#fff',
        confirmButtonColor: '#890000',
        confirmButtonText: 'Fechar'
    });

    if (campId && campId.trim() !== '') {
        const agora = new Date();
        const dataStr = `${String(agora.getDate()).padStart(2, '0')}/${String(agora.getMonth() + 1).padStart(2, '0')}/${agora.getFullYear()} ${String(agora.getHours()).padStart(2, '0')}:${String(agora.getMinutes()).padStart(2, '0')}:${String(agora.getSeconds()).padStart(2, '0')}`;
        
        const pacote = {
            nome: `Teste de ${nomePericia}`,
            personagem: persoNome,
            detalhes: `1d20${sinal}${Math.abs(totalReal)}: [${d20}] ${sinal} ${totalReal} = ${resultado}`,
            timestamp: dataStr
        };

        try {
            await fetch(`/api/campanha/${campId}/rolagem`, {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify(pacote)
            });
        } catch (error) {
            console.error("Erro ao registrar rolagem:", error);
        }
    }
}