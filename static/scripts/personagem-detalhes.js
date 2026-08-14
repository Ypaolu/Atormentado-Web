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

async function salvarCampoGenerico(campo, valor) {
    const persoId = window.location.pathname.split('/').pop();
    
    try {
        await fetch(`/api/personagem/${persoId}/atualizar-status`, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ [campo]: valor })
        });
    } catch (error) {
        console.error(`Erro ao salvar ${campo}:`, error);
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
    
    atualizarDefesaEDeslocamento(); 

    const eqTotal = document.getElementById('defesa-eq-total');
    const novaTotal = eqTotal ? parseInt(eqTotal.innerText) : 10;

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
    const textareas = document.querySelectorAll('.input-linha-prof');
    textareas.forEach(txt => ajustarAlturaTextarea(txt));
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
    
    const valorBase = parseInt(document.getElementById('span-attr-' + attrKey).textContent) || 0;

    const condicoesAtivas = Array.from(document.querySelectorAll('.condicao-checkbox:checked')).map(cb => cb.value);

    const atributosFisicos = ['forca', 'destreza', 'constituicao'];
    const atributosMentais = ['inteligencia', 'sabedoria', 'carisma'];

    let penalidade = 0;

    condicoesAtivas.forEach(condicao => {
        let pDestaCondicao = 0;

        if (atributosFisicos.includes(attrKey) && (condicao === "Debilitado" || condicao === "Fraco")) {
            pDestaCondicao = (condicao === "Debilitado") ? -5 : -2;
        } 
        else if (atributosMentais.includes(attrKey) && (condicao === "Esmorecido" || condicao === "Frustrado")) {
            pDestaCondicao = (condicao === "Esmorecido") ? -5 : -2;
        }

        if (pDestaCondicao < penalidade) {
            penalidade = pDestaCondicao;
        }
    });

    const valorFinal = valorBase + penalidade;

    const d20 = Math.floor(Math.random() * 20) + 1;
    const total = d20 + valorFinal;
    const sinal = valorFinal >= 0 ? '+' : '-';
    
    let cor = '#ffffff';
    if (d20 === 20) cor = '#2bff00';
    if (d20 === 1) cor = '#ff4d4d';
    
    let corBonus = penalidade < 0 ? '#ff4d4d' : '#aaa';
    
    const detalheText = `${d20} ${sinal} ${Math.abs(valorFinal)} = ${total}`;

    Swal.fire({
        title: `Teste de ${nomeExibicao}`,
        html: `<div style="font-size: 3rem; font-weight: bold; color: ${cor};">${total}</div>
               <div style="font-size: 1.1rem; margin-top: 10px;">
                   <span style="color: #aaa;">${d20}</span> 
                   <span style="color: ${corBonus}; font-weight: bold;">${sinal} ${Math.abs(valorFinal)}</span>
               </div>`,
        background: '#111',
        color: '#fff',
        position: 'bottom-end',
        backdrop: false,       
        showConfirmButton: false,
        showCloseButton: true,
        width: '400px',
        padding: '10px',
        customClass: {
            popup: 'popup-borda-vermelha'
        }
    });

    await registrarRolagemHistorico(`Teste de ${nomeExibicao}`, detalheText);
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
    
    atualizarTodasAsPericias();
    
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
    await salvarPericiaCompleta(nome); 
}

async function salvarAtributoPericiaDOM(nome) {
    await salvarPericiaCompleta(nome);
}

async function salvarOutrosPericiaDOM(nome, baseCalculo) {
    await salvarPericiaCompleta(nome); 
}

const periciasRestritas = ["ADESTRAMENTO*","CONHECIMENTO*","GUERRA*","JOGATINA*","LADINAGEM*+","MISTICISMO*","NOBREZA*","OFÍCIO*","PILOTAGEM*","RELIGIÃO*"];
const periciasPenalidade = ["ACROBACIA+","FURTIVIDADE+","LADINAGEM*+"];
const listaTodasPericias = ["ACROBACIA+","ADESTRAMENTO*","ATLETISMO","ATUAÇÃO","CAVALGAR","CONHECIMENTO*","CURA","DIPLOMACIA","ENGANAÇÃO","FORTITUDE","FURTIVIDADE+","GUERRA*","INICIATIVA","INTIMIDAÇÃO","INTUIÇÃO","INVESTIGAÇÃO","JOGATINA*","LADINAGEM*+","LUTA","MISTICISMO*","NOBREZA*","OFÍCIO*","PERCEPÇÃO","PILOTAGEM*","PONTARIA","REFLEXOS","RELIGIÃO*","SOBREVIVÊNCIA","VONTADE"];

function recalcularPericiaVisual(nome) {
    const safeId = nome.replace(/[\*\+]/g, '');
    const spanNome = document.getElementById('nome-' + safeId);
    if (!spanNome) return;

    const selectAttr = document.getElementById('attr-' + safeId);
    const inputOutros = document.getElementById('outros-' + safeId);
    
    const row = spanNome.parentElement;
    const spanTreino = row.querySelector('.p-treino');
    const spanTotal = document.getElementById('total-' + safeId);
    
    let treinada = spanNome.dataset.treinada === 'true';
    let atributo = selectAttr.value;
    let outros = parseInt(inputOutros.value) || 0;

    let nivel = parseInt(document.getElementById('texto-nivel-estatico').innerText) || 1;

    const mapAttrId = {
        'força': 'span-attr-forca', 'destreza': 'span-attr-destreza',
        'constituição': 'span-attr-constituicao', 'inteligência': 'span-attr-inteligencia',
        'sabedoria': 'span-attr-sabedoria', 'carisma': 'span-attr-carisma'
    };
    let valorAttr = parseInt(document.getElementById(mapAttrId[atributo]).innerText) || 0;

    let ehRestrita = periciasRestritas.includes(nome);
    let penalizaArmadura = periciasPenalidade.includes(nome);

    let metadeNivel = (!treinada && ehRestrita) ? 0 : Math.floor(nivel / 2);
    let attrMostrado = (!treinada && ehRestrita) ? 0 : valorAttr;

    let bonusTreino = 0;
    if (treinada) {
        if (nivel >= 15) bonusTreino = 6;
        else if (nivel >= 7) bonusTreino = 4;
        else if (nivel >= 1) bonusTreino = 2;
    }

    let condicoesAtivas = Array.from(document.querySelectorAll('.condicao-checkbox:checked')).map(cb => cb.value);
    let penCondicao = 0;
    
    condicoesAtivas.forEach(c => {
        let p = 0;
        let aL = atributo.toLowerCase();
        let nL = nome.toLowerCase();
        switch(c) {
            case "Abalado": p = -2; break;
            case "Apavorado": p = -5; break;
            case "Bebum": if(["carisma", "destreza"].includes(aL)) p = -5; break;
            case "Cego": if(["força", "destreza"].includes(aL)) p = -5; break;
            case "Debilitado": if(["força", "destreza", "constituição"].includes(aL)) p = -5; break;
            case "Desprevenido": if(nL === "reflexos") p = -5; break;
            case "Embriagado": if(["carisma", "destreza"].includes(aL)) p = -2; break;
            case "Esmorecido": if(["inteligência", "sabedoria", "carisma"].includes(aL)) p = -5; break;
            case "Fascinado": if(nL === "percepção") p = -5; break;
            case "Fraco": if(["força", "destreza", "constituição"].includes(aL)) p = -2; break;
            case "Frustrado": if(["inteligência", "sabedoria", "carisma"].includes(aL)) p = -2; break;
            case "Ofuscado": if(nL === "percepção") p = -2; break;
            case "Sobrecarregado": if(["acrobacia+", "furtividade+", "ladinagem*+"].includes(nL)) p = -5; break;
            case "Surdo": if(nL === "iniciativa") p = -5; break;
        }
        if (p < penCondicao) penCondicao = p;
    });

    let elPenArm = document.getElementById('hidden-pen-armadura');
    let penArmadura = elPenArm ? parseInt(elPenArm.value) : 0;
    let penArmaduraAplicada = penalizaArmadura ? penArmadura : 0;

    const tamBonus = {"Minúsculo": 5, "Pequeno": 2, "Grande": -2, "Enorme": -5, "Colossal": -10};
    const tamanhoPerso = document.getElementById('texto-tamanho').innerText || 'Médio';
    let bonusTamApli = (nome === 'FURTIVIDADE+') ? (tamBonus[tamanhoPerso] || 0) : 0;

    let penalidadesTotaisVisuais = penCondicao + penArmaduraAplicada + bonusTamApli;
    let total = metadeNivel + attrMostrado + bonusTreino + outros + penalidadesTotaisVisuais;

    spanTreino.innerText = bonusTreino;
    spanTotal.innerText = total;
    
    let divPen = row.querySelector('.p-penalidades-wrapper');
    if (divPen) {
        divPen.innerHTML = '';
        if (penalidadesTotaisVisuais !== 0) {
            let spanP = document.createElement('span');
            spanP.className = 'p-penalidade';
            spanP.title = 'Penalidades';
            spanP.innerText = penalidadesTotaisVisuais > 0 ? '+' + penalidadesTotaisVisuais : penalidadesTotaisVisuais;
            divPen.appendChild(spanP);
        }
    }

    if (treinada) {
        spanNome.style.color = '#ff4d4d';
        spanNome.style.fontWeight = 'bold';
    } else {
        spanNome.style.color = '#888';
        spanNome.style.fontWeight = 'normal';
    }
}

function atualizarTodasAsPericias() {
    listaTodasPericias.forEach(nome => {
        recalcularPericiaVisual(nome);
    });
}

async function salvarPericiaCompleta(nome) {
    const persoId = window.location.pathname.split('/').pop();
    const safeId = nome.replace(/[\*\+]/g, '');
    
    const spanNome = document.getElementById('nome-' + safeId);
    const selectAttr = document.getElementById('attr-' + safeId);
    const inputOutros = document.getElementById('outros-' + safeId);
    
    recalcularPericiaVisual(nome);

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
    } catch (error) {
        console.error("Erro ao salvar perícia:", error);
    }
}

async function rolarTestePericia(nomePericia, totalEstatico) {
    const campId = document.getElementById('hidden-campanha-id')?.value;
    const persoNome = document.getElementById('hidden-perso-nome')?.value || 'Desconhecido';
    
    const safeId = nomePericia.replace(/[\*\+]/g, '').toUpperCase();
    const idTotal = 'total-' + safeId;
    const spanTotal = document.getElementById(idTotal);
    
    let totalReal = totalEstatico;
    if(spanTotal) {
        totalReal = parseInt(spanTotal.innerText);
        if (isNaN(totalReal)) totalReal = totalEstatico;
    }

    const d20 = Math.floor(Math.random() * 20) + 1;
    const resultado = d20 + totalReal;
    const sinal = totalReal >= 0 ? '+' : '';
    
    let cor = '#ffffff';
    if (d20 === 20) cor = '#2bff00'; 
    if (d20 === 1) cor = '#ff4d4d';

    Swal.fire({
        title: `Teste de ${nomePericia}`,
        html: `<div style="font-size: 3rem; font-weight: bold; color: ${cor};">${resultado}</div>
               <div style="color: #aaa; font-size: 1.1rem; margin-top: 10px;">${d20} ${sinal} ${totalReal}</div>`,
        background: '#111',
        color: '#fff',
        position: 'bottom-end',
        backdrop: false,      
        showConfirmButton: false, 
        showCloseButton: true,
        width: '400px',
        padding: '10px',
        customClass: {
            popup: 'popup-borda-vermelha'
        }
    });

    await registrarRolagemHistorico(`Teste de ${nomePericia}`, `${d20} ${sinal} ${totalReal} = ${resultado}`);
}

function abrirInfoCondicao(nome, descricao) {
    Swal.fire({
        title: nome,
        text: descricao,
        background: '#111',
        color: '#fff',
        confirmButtonColor: '#890000',
        confirmButtonText: 'Entendi'
    });
}

async function toggleCondicao(checkbox) {
    let isChecked = checkbox.checked;
    let integrados = JSON.parse(checkbox.dataset.integrados || "[]");

    if (isChecked) {
        integrados.forEach(intName => {
            let safeId = 'chk-cond-' + intName.replace(/\s+/g, '');
            let chkInt = document.getElementById(safeId);
            if (chkInt && !chkInt.checked) {
                chkInt.checked = true;
            }
        });
    } else {
        integrados.forEach(intName => {
            let safeId = 'chk-cond-' + intName.replace(/\s+/g, '');
            let chkInt = document.getElementById(safeId);
            if (chkInt && chkInt.checked) {
                chkInt.checked = false;
            }
        });
    }

    let checkedBoxes = document.querySelectorAll('.condicao-checkbox:checked');
    let condicoesAtivas = Array.from(checkedBoxes).map(cb => cb.value);

    atualizarTagsCondicoesVisuais(condicoesAtivas);
    atualizarTodasAsPericias();
    atualizarDefesaEDeslocamento();

    const persoId = window.location.pathname.split('/').pop();
    try {
        await fetch(`/api/personagem/${persoId}/atualizar-status`, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ condicoes: condicoesAtivas })
        });
    } catch (error) {
        console.error("Erro ao salvar condições:", error);
    }
}

function removerCondicao(elemento, valor) {
    let safeId = 'chk-cond-' + valor.replace(/\s+/g, '');
    let checkbox = document.getElementById(safeId);
    
    if (checkbox) {
        checkbox.checked = false;
        toggleCondicao(checkbox);
    } else {
        elemento.remove();
    }
}

function atualizarTagsCondicoesVisuais(condicoesAtivas) {
    const containers = ['lista-condicoes-esq', 'lista-condicoes'];
    
    containers.forEach(containerId => {
        const div = document.getElementById(containerId);
        if (!div) return;
        
        div.innerHTML = ''; 
        
        if (condicoesAtivas.length === 0) {
            if (containerId === 'lista-condicoes-esq') {
                div.innerHTML = '<span style="color: #888; font-size: 0.8rem; font-style: italic;">Nenhuma condição ativa.</span>';
            }
            return;
        }
        
        condicoesAtivas.forEach(condicao => {
            const span = document.createElement('span');
            span.className = 'condicao-tag';
            span.innerText = condicao;
            span.onclick = function() { removerCondicao(this, condicao); };
            div.appendChild(span);
        });
    });
}

function atualizarDefesaEDeslocamento() {
    let condicoesAtivas = Array.from(document.querySelectorAll('.condicao-checkbox:checked')).map(cb => cb.value);
    
    let agi = parseInt(document.getElementById('defesa-agi-val').innerText) || 0;
    let equip = parseInt(document.getElementById('defesa-equip-val').innerText) || 0;
    let outros = parseInt(document.getElementById('in-defesa-outros').value) || 0;
    let defesaBase = 10 + agi + equip + outros;
    
    let penDefMap = { "Desprevenido": -5, "Indefeso": -10, "Vulnerável": -2 };
    let penDefesa = 0;
    
    condicoesAtivas.forEach(c => {
        if (penDefMap[c] && penDefMap[c] < penDefesa) {
            penDefesa = penDefMap[c];
        }
    });
    
    let defEqTotal = document.getElementById('defesa-eq-total');
    if (defEqTotal) {
        defEqTotal.innerText = defesaBase + penDefesa;
        defEqTotal.style.color = penDefesa < 0 ? '#ff4d4d' : '#fff';
    }

    let inputDesloc = document.getElementById('in-deslocamento');
    
    if (inputDesloc) {
        let baseStr = inputDesloc.getAttribute('data-base') || '9';
        let deslBase = parseFloat(baseStr.replace(/[^\d.,]/g, '').replace(',', '.')) || 9.0;
        let deslEfetivo = deslBase;

        let condicoesAtivas = Array.from(document.querySelectorAll('.condicao-checkbox:checked')).map(cb => cb.value);

        if (condicoesAtivas.includes('Imóvel') || condicoesAtivas.includes('Paralisado')) {
            deslEfetivo = 0;
        } else if (condicoesAtivas.includes('Caído')) {
            deslEfetivo = 1.5;
        } else {
            let isLento = condicoesAtivas.includes('Lento') || condicoesAtivas.includes('Cego') || condicoesAtivas.includes('Exausto') || condicoesAtivas.includes('Enredado');
            
            let deslLento = isLento ? (deslBase / 2) : deslBase;
            let deslCarga = condicoesAtivas.includes('Sobrecarregado') ? (deslBase - 3) : deslBase;
            
            deslEfetivo = deslLento < deslCarga ? deslLento : deslCarga;
        }
        
        if (deslEfetivo < 0) deslEfetivo = 0;
        
        let resultStr = (deslEfetivo % 1 === 0 ? deslEfetivo.toString() : deslEfetivo.toFixed(1).replace('.', ',')) + 'm';
        
        inputDesloc.value = resultStr;
        inputDesloc.style.color = deslEfetivo < deslBase ? '#ff4d4d' : '#fff';
    }
}

function atualizarBaseDeslocamento(input) {
    input.setAttribute('data-base', input.value);
    salvarCampoGenerico('deslocamento', input.value);
}

function mudarAbaDir(aba) {
    document.querySelectorAll('.tab-btn-dir').forEach(btn => btn.classList.remove('active'));
    document.querySelectorAll('.tab-content-dir').forEach(content => content.style.display = 'none');
    
    document.getElementById(`btn-${aba}`).classList.add('active');
    document.getElementById(`aba-${aba}`).style.display = 'flex';
}

document.addEventListener("DOMContentLoaded", () => {
    const toolbarOptions = [
        ['bold', 'italic', 'underline', 'strike'],
        [{ 'list': 'ordered'}, { 'list': 'bullet' }],
        ['clean'] 
    ];

    if (document.getElementById('editor-historia')) {
        const quillHistoria = new Quill('#editor-historia', { theme: 'snow', modules: { toolbar: toolbarOptions } });
        const quillDescricao = new Quill('#editor-descricao', { theme: 'snow', modules: { toolbar: toolbarOptions } });
        const quillAnotacoes = new Quill('#editor-anotacoes', { theme: 'snow', modules: { toolbar: toolbarOptions } });

        let timeoutIds = {};
        function agendarSalvamento(campo, quillInstance) {
            clearTimeout(timeoutIds[campo]);
            timeoutIds[campo] = setTimeout(() => {
                const htmlContent = quillInstance.root.innerHTML;
                salvarCampoGenerico(campo, htmlContent);
            }, 1500); 
        }

        quillHistoria.on('text-change', () => agendarSalvamento('historia', quillHistoria));
        quillDescricao.on('text-change', () => agendarSalvamento('descricao', quillDescricao));
        quillAnotacoes.on('text-change', () => agendarSalvamento('anotacoes', quillAnotacoes));
    }
});

function toggleDescricao(headerElement) {
    const card = headerElement.closest('.habilidade-card');
    const descricao = card.querySelector('.descricao-habilidade');
    const seta = headerElement.querySelector('.seta-expandir');

    if (descricao.style.display === 'none' || descricao.style.display === '') {
        descricao.style.display = 'block';
        seta.style.transform = 'rotate(180deg)';
    } else {
        descricao.style.display = 'none';
        seta.style.transform = 'rotate(0deg)';
    }
}

let sortableHabilidades = null;

function inicializarSortableHabilidades() {
    const listaHabilidades = document.getElementById('lista-habilidades-sortable');
    if (listaHabilidades) {
        if (sortableHabilidades) sortableHabilidades.destroy();
        
        sortableHabilidades = new Sortable(listaHabilidades, {
            handle: '.change-position',
            animation: 150,
            ghostClass: 'sortable-ghost',
            scroll: true,
            scrollSensitivity: 60,
            scrollSpeed: 15,
            forceFallback: true,
            bubbleScroll: true,
            onEnd: function (evt) {
                if (evt.oldIndex === evt.newIndex) return;

                let cards = listaHabilidades.querySelectorAll('.habilidade-card');
                let atualizacoes = {};

                cards.forEach((card, index) => {
                    let posAntiga = parseInt(card.getAttribute('data-posicao'));
                    if (posAntiga !== index) {
                        let nomeHab = card.getAttribute('data-nome-hab');
                        atualizacoes[`habilidades.${nomeHab}.posicao`] = index;
                        card.setAttribute('data-posicao', index);
                    }
                });

                if (Object.keys(atualizacoes).length > 0) {
                    salvarNovaOrdem(atualizacoes);
                }
            }
        });
    }
}

document.addEventListener('DOMContentLoaded', inicializarSortableHabilidades);

function salvarNovaOrdem(atualizacoes) {
    console.log("Enviando novas posições para o banco:", atualizacoes);
    
    const persoId = document.getElementById('personagem-id').value;
    fetch(`/personagem/${persoId}/atualizar-multiplos`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ campos: atualizacoes })
    })
    .then(res => {
        if (!res.ok) throw new Error("Falha ao salvar a nova ordem");
        console.log("Ordem salva com sucesso!");
    })
    .catch(err => {
        console.error(err);
    });
}

window.rolarAtaqueCompleto = async function(nomeAtaque, pericia, bonusAtkStr, danoBase, danoSecundario, atributoRef, margemAmeacaStr, multiplicadorStr, modoAtaque) {
    
    let safePericiaId = 'total-' + pericia.replace(/[\*\+]/g, '').toUpperCase();
    let elPericia = document.getElementById(safePericiaId);
    let bonusPericia = elPericia ? parseInt(elPericia.innerText) || 0 : 0;
    
    let bonusItem = parseInt(bonusAtkStr) || 0;

    const mapAttrId = {
        'força': 'span-attr-forca', 'destreza': 'span-attr-destreza',
        'constituição': 'span-attr-constituicao', 'inteligência': 'span-attr-inteligencia',
        'sabedoria': 'span-attr-sabedoria', 'carisma': 'span-attr-carisma'
    };
    let atributoKey = (atributoRef || '').toLowerCase();
    let bonusAtributoDano = 0;
    
    if (atributoKey !== 'nenhum' && mapAttrId[atributoKey]) {
        let elAttr = document.getElementById(mapAttrId[atributoKey]);
        bonusAtributoDano = elAttr ? parseInt(elAttr.innerText) || 0 : 0;
    }

    function rolarStringDano(expr) {
        if (!expr || expr === '-' || expr === '0') return { total: 0, texto: '0' };
        
        let mathExpr = expr.toLowerCase().replace(/\s+/g, '');
        let textoVisual = expr.toLowerCase();
        
        let regex = /(\d+)d(\d+)/g;
        let match;
        
        while ((match = regex.exec(mathExpr)) !== null) {
            let original = match[0];
            let qtd = parseInt(match[1]);
            let lados = parseInt(match[2]);
            let soma = 0;
            let rolagens = [];
            
            for(let i=0; i<qtd; i++) {
                let r = Math.floor(Math.random() * lados) + 1;
                soma += r;
                rolagens.push(r);
            }
            
            mathExpr = mathExpr.replace(original, soma);
            
            let visualStr = rolagens.join('+');
            textoVisual = textoVisual.replace(original, `<span style="color:#aaa;">${visualStr}</span>`);
            
            regex.lastIndex = 0;
        }
        
        let total = 0;
        try {
            let contaLimpa = mathExpr.replace(/[^0-9\+\-\*\/\(\)\.]/g, '');
            total = eval(contaLimpa) || 0;
        } catch(e) { total = 0; }
        
        return { total: total, texto: textoVisual };
    }

    let isTeste = modoAtaque === 'Normal' || modoAtaque === 'Apenas Teste';
    let isDano = modoAtaque === 'Normal' || modoAtaque === 'Apenas Dano';

    let htmlSwal = '';
    let stringHistorico = '';
    let isCrit = false;

    if (isTeste) {
        let d20 = Math.floor(Math.random() * 20) + 1;
        let totalAcerto = d20 + bonusPericia + bonusItem;
        
        let margem = parseInt(margemAmeacaStr) || 20;
        isCrit = d20 >= margem;
        let isFumble = d20 === 1;

        let corAcerto = '#fff';
        if (isCrit) corAcerto = '#2bff00';
        else if (isFumble) corAcerto = '#ff4d4d';

        htmlSwal += `
            <div style="font-size: 1.2rem; color: #ccc;">Teste de Ataque: <strong style="font-size: 1.5rem; color: ${corAcerto};">${totalAcerto}</strong></div>
            <div style="font-size: 0.85rem; color: #888; margin-bottom: ${isDano ? '15px' : '0'};">${d20} + ${bonusPericia} + ${bonusItem}</div>
        `;
        stringHistorico += `Teste: ${d20} + ${bonusPericia} + ${bonusItem} = ${totalAcerto}`;
    }

    if (isDano) {
        let mult = parseInt(multiplicadorStr.replace(/\D/g, '')) || 2;
        let expressaoDano = danoBase;
        
        if (isCrit && isTeste) {
            expressaoDano = Array(mult).fill(danoBase).join(' + ');
        }
        
        if (danoSecundario && danoSecundario.trim() !== '' && danoSecundario.trim() !== '-') {
            expressaoDano += ' + ' + danoSecundario;
        }
        
        if (bonusAtributoDano !== 0) {
            expressaoDano += (bonusAtributoDano > 0 ? ' + ' : ' ') + bonusAtributoDano;
        }

        let resultDano = rolarStringDano(expressaoDano);

        if (isTeste) {
            htmlSwal += `<hr style="border: 1px dashed #333; margin: 10px 0;">`;
            stringHistorico += ` | `;
        }

        htmlSwal += `
            <div style="font-size: 1.2rem; color: #ccc;">Dano: <strong style="font-size: 1.5rem; color: #ffffff;">${resultDano.total}</strong></div>
            <div style="font-size: 0.85rem; color: #888;">${resultDano.texto}</div>
        `;
        
        let textoDanoChat = resultDano.texto.replace(/<[^>]*>?/gm, '');
        stringHistorico += `Dano: ${textoDanoChat} = ${resultDano.total}`;
    }

    Swal.fire({
        title: nomeAtaque,
        html: htmlSwal,
        background: '#111',
        color: '#fff',
        position: 'bottom-end',
        backdrop: false,        
        showConfirmButton: false, 
        showCloseButton: true,
        width: '400px',
        padding: '10px',
        customClass: {
            popup: 'popup-borda-vermelha'
        }
    });

    let sufixo = modoAtaque === 'Apenas Teste' ? ' (Teste)' : modoAtaque === 'Apenas Dano' ? ' (Dano)' : '';
    await registrarRolagemHistorico(`${nomeAtaque}${sufixo}`, stringHistorico);
};

function filtrarAtaques() {
    let input = document.getElementById('buscaAtaques').value.toLowerCase();
    let container = document.getElementById('lista-ataques-container');
    
    if (!container) return; 
    
    let cards = container.querySelectorAll('.habilidade-card');
    let encontrou = 0;

    let msgAntiga = document.getElementById('msg-vazia-ataques');
    if (msgAntiga) msgAntiga.remove();

    cards.forEach(card => {
        let nome = card.querySelector('h4').innerText.toLowerCase();
        
        if (nome.includes(input)) {
            card.style.display = "block";
            encontrou++;
        } else {
            card.style.display = "none";
        }
    });

    if (encontrou === 0 && cards.length > 0) {
        let msg = document.createElement('p');
        msg.id = 'msg-vazia-ataques';
        msg.style.textAlign = 'center';
        msg.style.marginTop = '20px';
        msg.style.color = '#888';
        msg.style.fontStyle = 'italic';
        msg.innerText = 'Nenhum ataque encontrado com esse nome.';
        container.appendChild(msg);
    }
}

function filtrarHabilidades() {
    let input = document.getElementById('buscaHabilidades').value.toLowerCase();
    let container = document.getElementById('lista-habilidades-sortable');
    
    if (!container) return; 
    
    let cards = container.querySelectorAll('.habilidade-card');
    let encontrou = 0;

    let msgAntiga = document.getElementById('msg-vazia-habs');
    if (msgAntiga) msgAntiga.remove();

    cards.forEach(card => {
        let nome = card.querySelector('h4').innerText.toLowerCase();
        
        let tagEl = card.querySelector('.nome-tag-hab span');
        let tag = tagEl ? tagEl.innerText.toLowerCase() : '';

        if (nome.includes(input) || tag.includes(input)) {
            card.style.display = "block";
            encontrou++;
        } else {
            card.style.display = "none";
        }
    });

    if (encontrou === 0 && cards.length > 0) {
        let msg = document.createElement('p');
        msg.id = 'msg-vazia-habs';
        msg.style.textAlign = 'center';
        msg.style.marginTop = '20px';
        msg.style.color = '#888';
        msg.style.fontStyle = 'italic';
        msg.innerText = 'Nenhuma habilidade encontrada com esse nome ou tag.';
        container.appendChild(msg);
    }
}

function filtrarMagias() {
    let input = document.getElementById('buscaMagias').value.toLowerCase();
    let container = document.getElementById('lista-magias-container');
    
    if (!container) return; 
    
    let cards = container.querySelectorAll('.habilidade-card');
    let encontrou = 0;

    let msgAntiga = document.getElementById('msg-vazia-magias');
    if (msgAntiga) msgAntiga.remove();

    cards.forEach(card => {
        let nome = card.querySelector('h4').innerText.toLowerCase();
        
        if (nome.includes(input)) {
            card.style.display = "block";
            encontrou++;
        } else {
            card.style.display = "none";
        }
    });

    if (encontrou === 0 && cards.length > 0) {
        let msg = document.createElement('p');
        msg.id = 'msg-vazia-magias';
        msg.style.textAlign = 'center';
        msg.style.marginTop = '20px';
        msg.style.color = '#888';
        msg.style.fontStyle = 'italic';
        msg.innerText = 'Nenhuma magia encontrada com esse nome.';
        container.appendChild(msg);
    }
}

async function atualizarCDMagia() {
    const selAttr = document.getElementById('sel-magia-attr').value;
    const extra = parseInt(document.getElementById('in-magia-bonus').value) || 0;
    const nivel = parseInt(document.getElementById('texto-nivel-estatico').innerText) || 1;
    const metadeNivel = Math.floor(nivel / 2);

    const mapAttrId = {
        'Força': 'span-attr-forca', 'Destreza': 'span-attr-destreza',
        'Constituição': 'span-attr-constituicao', 'Inteligência': 'span-attr-inteligencia',
        'Sabedoria': 'span-attr-sabedoria', 'Carisma': 'span-attr-carisma'
    };

    let attrVal = 0;
    const spanElement = document.getElementById(mapAttrId[selAttr]);
    if (spanElement) {
        attrVal = parseInt(spanElement.innerText) || 0;
    }

    const cdFinal = 10 + metadeNivel + attrVal + extra;
    document.getElementById('span-magia-cd').innerText = cdFinal;

    const persoId = document.getElementById('personagem-id').value || window.location.pathname.split('/').pop();
    try {
        await fetch(`/api/personagem/${persoId}/atualizar-status`, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({
                "magia.atributoChaveInfo.atributoChave": selAttr,
                "magia.atributoChaveInfo.bonusExtra": extra,
                "magia.atributoChaveInfo.modificador": attrVal
            })
        });
    } catch (e) {
        console.error("Erro ao salvar CD de magia", e);
    }
}

document.addEventListener('DOMContentLoaded', () => {
    if (document.getElementById('span-magia-cd')) {
        atualizarCDMagia();
    }
});

window.rolarDanoMagia = async function(nomeMagia, expressaoDano) {
    function rolarStringDano(expr) {
        if (!expr || expr === '-' || expr === '0') return { total: 0, texto: '0' };
        
        let mathExpr = expr.toLowerCase().replace(/\s+/g, '');
        let textoVisual = expr.toLowerCase();
        let regex = /(\d+)d(\d+)/g;
        let match;
        
        while ((match = regex.exec(mathExpr)) !== null) {
            let original = match[0];
            let qtd = parseInt(match[1]);
            let lados = parseInt(match[2]);
            let soma = 0;
            let rolagens = [];
            
            for(let i=0; i<qtd; i++) {
                let r = Math.floor(Math.random() * lados) + 1;
                soma += r;
                rolagens.push(r);
            }
            mathExpr = mathExpr.replace(original, soma);
            textoVisual = textoVisual.replace(original, `<span style="color:#aaa;">${soma} <span style="font-size: 0.7em;">[${rolagens.join(',')}]</span></span>`);
            regex.lastIndex = 0;
        }
        
        let total = 0;
        try {
            let contaLimpa = mathExpr.replace(/[^0-9\+\-\*\/\(\)\.]/g, '');
            total = eval(contaLimpa) || 0;
        } catch(e) { total = 0; }
        
        return { total: total, texto: textoVisual };
    }

    let resultDano = rolarStringDano(expressaoDano);

    let htmlDano = `
        <div style="font-size: 1.2rem; color: #ccc;">Dano: <strong style="font-size: 1.8rem; color: #ffffff;">${resultDano.total}</strong></div>
        <div style="font-size: 0.9rem; color: #888; margin-top: 5px;">${resultDano.texto}</div>
    `;

    Swal.fire({
        title: `${nomeMagia}`,
        html: htmlDano,
        background: '#111',
        color: '#fff',
        position: 'bottom-end',
        backdrop: false,
        showConfirmButton: false,
        showCloseButton: true,
        width: '400px',
        padding: '10px',
        customClass: {
            popup: 'popup-borda-vermelha'
        }
    });

    const campId = document.getElementById('hidden-campanha-id')?.value;
    const persoNome = document.getElementById('hidden-perso-nome')?.value || 'Desconhecido';
    const detalhes = `Dano: ${resultDano.total} <br> <small>${resultDano.texto.replace(/<[^>]*>/g, '')}</small>`;
    
    await registrarRolagemHistorico(`${nomeMagia}`, detalhes);
};

function criarMagia() {
    abrirModalMagia(false, '', {});
}

function editarMagia(nome) {
    const dados = window.magiasData[nome] || {};
    const card = document.querySelector(`.habilidade-card[data-nome-hab="${nome}"]`);
    
    abrirModalMagia(true, nome, dados);
}

let quillMagia;

function abrirModalMagia(isEdit, nomeAtual, info) {
    const swalInputDark = "width: 100%; box-sizing: border-box; background-color: #222; border: 1px solid #444; color: #fff; border-radius: 4px; padding: 8px; font-family: inherit;";

    const optClass = ['Arcana', 'Divina', 'Universal'].map(c => `<option value="${c}" ${info.classificacao === c ? 'selected' : ''}>${c}</option>`).join('');
    const optEscola = ['Abjuração', 'Adivinhação', 'Convocação', 'Encantamento', 'Evocação', 'Ilusão', 'Necromancia', 'Transmutação'].map(c => `<option value="${c}" ${info.escola === c ? 'selected' : ''}>${c}</option>`).join('');
    const optCirc = ['1°', '2°', '3°', '4°', '5°'].map(c => `<option value="${c}" ${info.circulo === c ? 'selected' : ''}>${c}</option>`).join('');
    
    const opcoesDuracao = ['Cena', 'Sustentada', 'Instantânea', 'Permanente', 'Descarregar'];
    const durPerso = info.duracao && !opcoesDuracao.includes(info.duracao);
    let optDur = opcoesDuracao.map(c => `<option value="${c}" ${info.duracao === c ? 'selected' : ''}>${c}</option>`).join('');
    optDur += `<option value="Outras" ${durPerso ? 'selected' : ''}>Outras</option>`;

    const opcoesExec = ['Padrão', 'Movimento', 'Completa', 'Reação', 'Livre'];
    const execPerso = info.execucao && !opcoesExec.includes(info.execucao);
    let optExec = opcoesExec.map(c => `<option value="${c}" ${info.execucao === c ? 'selected' : ''}>${c}</option>`).join('');
    optExec += `<option value="Outras" ${execPerso ? 'selected' : ''}>Outras</option>`;

    const opcoesAlcance = ['Curto (9m)', 'Médio (30m)', 'Longo (90m)', 'Toque', 'Pessoal', 'Infinito'];
    const alcPerso = info.alcance && !opcoesAlcance.includes(info.alcance);
    let optAlcance = opcoesAlcance.map(c => `<option value="${c}" ${info.alcance === c ? 'selected' : ''}>${c}</option>`).join('');
    optAlcance += `<option value="Outros" ${alcPerso ? 'selected' : ''}>Outros</option>`;

    const opcoesArea = ['Nenhuma', 'Linha', 'Cilindro', 'Cone', 'Esfera', 'Quadrado'];
    const areaPerso = info.area && !opcoesArea.includes(info.area);
    let optArea = opcoesArea.map(c => `<option value="${c}" ${info.area === c ? 'selected' : ''}>${c}</option>`).join('');
    optArea += `<option value="Outras" ${areaPerso ? 'selected' : ''}>Outras</option>`;

    const optRes = ['Nenhuma', 'Reflexos', 'Fortitude', 'Vontade'].map(c => `<option value="${c}" ${info.resistencia === c ? 'selected' : ''}>${c}</option>`).join('');
    const optResQtd = ['Parcial', 'Anula', 'Reduz à Metade', 'Desacredita'].map(c => `<option value="${c}" ${info.resistenciaQntd === c ? 'selected' : ''}>${c}</option>`).join('');

    let aprimoramentosHTML = '';
    if (info.aprimoramentos && info.aprimoramentos.length > 0) {
        info.aprimoramentos.forEach(ap => {
            aprimoramentosHTML += `
                <div class="sub-item-form aprimoramento-item" style="display: flex; gap: 10px; align-items: flex-start; margin-bottom: 10px; background: #1a1a1a; padding: 10px; border-radius: 4px;">
                    <input type="text" class="aprim-custo" value="${ap.custo}" placeholder="Ex: +2 PM" style="${swalInputDark}; width: 100px; flex-shrink: 0;">
                    <textarea class="aprim-desc" placeholder="Descrição do aprimoramento..." style="${swalInputDark}; flex: 1; resize: vertical;">${ap.descricao || ''}</textarea>
                    <button type="button" onclick="this.closest('.aprimoramento-item').remove()" style="background: transparent; color: #ff4d4d; border: none; font-size: 1.2rem; cursor: pointer; flex-shrink: 0; margin-top: 5px;">
                        <i class="fa-solid fa-trash"></i>
                    </button>
                </div>`;
        });
    }

    Swal.fire({
        title: isEdit ? 'Editar Magia' : 'Nova Magia',
        width: '900px',
        html: `
            <div style="text-align: left; margin-bottom: 15px;">
                <label style="color: #aaa; font-size: 0.8rem; text-transform: uppercase;">Nome da Magia</label>
                <input id="swal-mag-nome" value="${nomeAtual}" style="${swalInputDark}" placeholder="Ex: Bola de Fogo">
            </div>

            <div style="display: grid; grid-template-columns: 1fr 1fr 1fr; gap: 15px; text-align: left; margin-bottom: 15px;">
                <div>
                    <label style="color: #aaa; font-size: 0.8rem;">Classificação</label>
                    <select id="swal-mag-clas" style="${swalInputDark}">${optClass}</select>
                </div>
                <div>
                    <label style="color: #aaa; font-size: 0.8rem;">Escola</label>
                    <select id="swal-mag-esc" style="${swalInputDark}">${optEscola}</select>
                </div>
                <div>
                    <label style="color: #aaa; font-size: 0.8rem;">Círculo</label>
                    <select id="swal-mag-circ" style="${swalInputDark}">${optCirc}</select>
                </div>
            </div>

            <div style="display: grid; grid-template-columns: 1fr 1fr 1fr; gap: 15px; text-align: left; margin-bottom: 15px;">
                <div>
                    <div style="display: flex; justify-content: space-between; margin-bottom: 2px;">
                        <label style="color: #aaa; font-size: 0.8rem;">Duração</label>
                        <label id="lbl-dur-perso" style="color: #ff4d4d; font-size: 0.65rem; text-transform: uppercase; display: ${durPerso ? 'block' : 'none'};">Personalizada</label>
                    </div>
                    <div style="display: flex; gap: 8px;">
                        <select id="swal-mag-dur" style="${swalInputDark}; flex: 1;" onchange="
                            const custom = this.value === 'Outras';
                            document.getElementById('swal-mag-dur-perso').style.display = custom ? 'block' : 'none';
                            document.getElementById('lbl-dur-perso').style.display = custom ? 'block' : 'none';
                        ">${optDur}</select>
                        <input type="text" id="swal-mag-dur-perso" value="${durPerso ? info.duracao : ''}" style="${swalInputDark}; flex: 1; display: ${durPerso ? 'block' : 'none'};" placeholder="Ex: 1 dia">
                    </div>
                </div>

                <div>
                    <div style="display: flex; justify-content: space-between; margin-bottom: 2px;">
                        <label style="color: #aaa; font-size: 0.8rem;">Execução</label>
                        <label id="lbl-exec-perso" style="color: #ff4d4d; font-size: 0.65rem; text-transform: uppercase; display: ${execPerso ? 'block' : 'none'};">Personalizada</label>
                    </div>
                    <div style="display: flex; gap: 8px;">
                        <select id="swal-mag-exec" style="${swalInputDark}; flex: 1;" onchange="
                            const custom = this.value === 'Outras';
                            document.getElementById('swal-mag-exec-perso').style.display = custom ? 'block' : 'none';
                            document.getElementById('lbl-exec-perso').style.display = custom ? 'block' : 'none';
                        ">${optExec}</select>
                        <input type="text" id="swal-mag-exec-perso" value="${execPerso ? info.execucao : ''}" style="${swalInputDark}; flex: 1; display: ${execPerso ? 'block' : 'none'};" placeholder="Personalizada">
                    </div>
                </div>

                <div>
                    <div style="display: flex; justify-content: space-between; margin-bottom: 2px;">
                        <label style="color: #aaa; font-size: 0.8rem;">Alcance</label>
                        <label id="lbl-alc-perso" style="color: #ff4d4d; font-size: 0.65rem; text-transform: uppercase; display: ${alcPerso ? 'block' : 'none'};">Personalizado</label>
                    </div>
                    <div style="display: flex; gap: 8px;">
                        <select id="swal-mag-alc" style="${swalInputDark}; flex: 1;" onchange="
                            const custom = this.value === 'Outros';
                            document.getElementById('swal-mag-alc-perso').style.display = custom ? 'block' : 'none';
                            document.getElementById('lbl-alc-perso').style.display = custom ? 'block' : 'none';
                        ">${optAlcance}</select>
                        <input type="text" id="swal-mag-alc-perso" value="${alcPerso ? info.alcance : ''}" style="${swalInputDark}; flex: 1; display: ${alcPerso ? 'block' : 'none'};" placeholder="Personalizado">
                    </div>
                </div>
            </div>

            <div style="display: grid; grid-template-columns: 1fr 1fr 1fr; gap: 15px; text-align: left; margin-bottom: 15px;">
                <div>
                    <label style="color: #aaa; font-size: 0.8rem;">Alvo</label>
                    <input type="text" id="swal-mag-alvo" value="${info.alvo || ''}" style="${swalInputDark}" placeholder="Ex: 1 criatura">
                </div>
                
                <div>
                    <div style="display: flex; justify-content: space-between; margin-bottom: 2px;">
                        <label style="color: #aaa; font-size: 0.8rem;">Área</label>
                        <label id="lbl-area-perso" style="color: #ff4d4d; font-size: 0.65rem; text-transform: uppercase; display: ${areaPerso ? 'block' : 'none'};">Personalizada</label>
                    </div>
                    <div style="display: flex; gap: 8px;">
                        <select id="swal-mag-area" style="${swalInputDark}; flex: 1;" onchange="
                            const custom = this.value === 'Outras';
                            document.getElementById('swal-mag-area-perso').style.display = custom ? 'block' : 'none';
                            document.getElementById('lbl-area-perso').style.display = custom ? 'block' : 'none';
                        ">${optArea}</select>
                        <input type="text" id="swal-mag-area-perso" value="${areaPerso ? info.area : ''}" style="${swalInputDark}; flex: 1; display: ${areaPerso ? 'block' : 'none'};" placeholder="Ex: Nuvem">
                    </div>
                </div>

                <div>
                    <label style="color: #aaa; font-size: 0.8rem;">Tamanho (Área)</label>
                    <input type="text" id="swal-mag-tam" value="${info.tamanho || ''}" style="${swalInputDark}" placeholder="Ex: 9m">
                </div>
            </div>

            <div style="display: grid; grid-template-columns: 1fr 1fr 1fr; gap: 15px; text-align: left; margin-bottom: 15px;">
                <div>
                    <label style="color: #aaa; font-size: 0.8rem;">Resistência</label>
                    <select id="swal-mag-res" style="${swalInputDark}" onchange="
                        document.getElementById('div-tipo-resistencia').style.display = this.value === 'Nenhuma' ? 'none' : 'block';
                    ">${optRes}</select>
                </div>
                
                <div id="div-tipo-resistencia" style="display: ${(!info.resistencia || info.resistencia === 'Nenhuma') ? 'none' : 'block'};">
                    <label style="color: #aaa; font-size: 0.8rem;">Tipo Resistência</label>
                    <select id="swal-mag-resq" style="${swalInputDark}">${optResQtd}</select>
                </div>

                <div>
                    <label style="color: #aaa; font-size: 0.8rem;">Efeito</label>
                    <input type="text" id="swal-mag-ef" value="${info.efeito || ''}" style="${swalInputDark}" placeholder="Efeito da Magia">
                </div>
            </div>

            <div style="display: grid; grid-template-columns: 1fr 1fr 1fr; gap: 15px; text-align: left; margin-bottom: 15px;">
                <div>
                    <label style="color: #aaa; font-size: 0.8rem;">Dano 1</label>
                    <input type="text" id="swal-mag-d1" value="${info.dano1 || info.dano || ''}" style="${swalInputDark}" placeholder="Ex: 1d10 + 2">
                </div>
                <div>
                    <label style="color: #aaa; font-size: 0.8rem;">Dano 2</label>
                    <input type="text" id="swal-mag-d2" value="${info.dano2 || ''}" style="${swalInputDark}">
                </div>
                <div>
                    <label style="color: #aaa; font-size: 0.8rem;">Dano 3</label>
                    <input type="text" id="swal-mag-d3" value="${info.dano3 || ''}" style="${swalInputDark}">
                </div>
            </div>

            <div style="text-align: left; margin-bottom: 15px;">
                <label style="color: #aaa; font-size: 0.8rem; text-transform: uppercase;">Descrição</label>
                <div class="info-rich-group">
                    <div id="editor-magia-rich"></div>
                </div>
            </div>

            <hr style="border: 1px solid #333; margin: 20px 0;">
            
            <div style="text-align: left;">
                <h3 style="color: #fff; margin-bottom: 10px; font-size: 1.1rem; text-transform: uppercase;">Aprimoramentos</h3>
                <div id="lista-aprimoramentos-modal">
                    ${aprimoramentosHTML}
                </div>
                <button type="button" 
                    onclick="addAprimoramentoDOM()" 
                    onmouseover="this.style.color='#ff4d4d'; this.style.borderColor='#890000'" 
                    onmouseout="this.style.color='#888'; this.style.borderColor='#555'" 
                    style="background-color: transparent; border: 1px dashed #555; color: #888; padding: 8px 15px; border-radius: 4px; cursor: pointer; font-weight: bold; width: 100%; margin-top: 10px; transition: all 0.3s ease;">
                    + ADICIONAR APRIMORAMENTO
                </button>
            </div>
        `,
        background: '#111',
        color: '#fff',
        allowOutsideClick: false,
        showCloseButton: true,
        showCancelButton: true,
        cancelButtonText: 'Cancelar',
        confirmButtonText: 'Salvar',
        confirmButtonColor: '#890000',
        cancelButtonColor: '#444',
        customClass: { popup: 'popup-borda-vermelha' },
        didOpen: () => {
            quillMagia = new Quill('#editor-magia-rich', {
                theme: 'snow',
                modules: { toolbar: [['bold', 'italic', 'underline', 'strike'], [{ 'list': 'bullet' }], ['clean']] }
            });
            quillMagia.root.innerHTML = info.descricao || ''; 
        },
        preConfirm: () => {
            const nomeDigitado = document.getElementById('swal-mag-nome').value.trim();
            if (!nomeDigitado) {
                Swal.showValidationMessage('O nome da magia é obrigatório!');
                return false;
            }

            let vDur = document.getElementById('swal-mag-dur').value;
            let durFinal = vDur === 'Outras' ? document.getElementById('swal-mag-dur-perso').value : vDur;

            let vExec = document.getElementById('swal-mag-exec').value;
            let execFinal = vExec === 'Outras' ? document.getElementById('swal-mag-exec-perso').value : vExec;

            let vAlc = document.getElementById('swal-mag-alc').value;
            let alcFinal = vAlc === 'Outros' ? document.getElementById('swal-mag-alc-perso').value : vAlc;

            let vArea = document.getElementById('swal-mag-area').value;
            let areaFinal = vArea === 'Outras' ? document.getElementById('swal-mag-area-perso').value : vArea;

            let vRes = document.getElementById('swal-mag-res').value;
            let resQtdFinal = vRes === 'Nenhuma' ? '' : document.getElementById('swal-mag-resq').value;

            const aprimInputs = document.querySelectorAll('#lista-aprimoramentos-modal .aprimoramento-item');
            let aprimoramentosList = [];
            aprimInputs.forEach(item => {
                let custo = item.querySelector('.aprim-custo').value.trim();
                let desc = item.querySelector('.aprim-desc').value.trim();
                if (custo || desc) {
                    aprimoramentosList.push({ custo, descricao: desc });
                }
            });

            return {
                nome: nomeDigitado,
                dados: {
                    classificacao: document.getElementById('swal-mag-clas').value,
                    escola: document.getElementById('swal-mag-esc').value,
                    circulo: document.getElementById('swal-mag-circ').value,
                    duracao: durFinal,
                    execucao: execFinal,
                    alcance: alcFinal,
                    alvo: document.getElementById('swal-mag-alvo').value,
                    area: areaFinal,
                    tamanho: document.getElementById('swal-mag-tam').value,
                    resistencia: vRes,
                    resistenciaQntd: resQtdFinal,
                    efeito: document.getElementById('swal-mag-ef').value,
                    dano1: document.getElementById('swal-mag-d1').value,
                    dano2: document.getElementById('swal-mag-d2').value,
                    dano3: document.getElementById('swal-mag-d3').value,
                    descricao: quillMagia.root.innerHTML,
                    aprimoramentos: aprimoramentosList,
                }
            };
        }
    }).then((result) => {
        if (result.isConfirmed) {
            const dataRetorno = result.value;
            const persoId = document.getElementById('personagem-id').value || window.location.pathname.split('/').pop();
            let atualizacoes = {};
            
            if (isEdit && nomeAtual !== dataRetorno.nome) {
                atualizacoes[`magia.${nomeAtual}`] = null; 
            }
            
            atualizacoes[`magia.${dataRetorno.nome}`] = dataRetorno.dados;

            fetch(`/personagem/${persoId}/atualizar-multiplos`, {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ campos: atualizacoes })
            }).then(() => {
                Swal.fire({
                    icon: 'success', 
                    title: 'Magia Salva!', 
                    background: '#111', 
                    color: '#fff', 
                    customClass: { popup: 'popup-borda-vermelha' },
                    showConfirmButton: false, 
                    timer: 1500})
                .then(() => recarregarAbaDinamicamente('aba-magias')); 
            });
        }
    });
}

window.addAprimoramentoDOM = function() {
    const swalInputDark = "width: 100%; box-sizing: border-box; background-color: #222; border: 1px solid #444; color: #fff; border-radius: 4px; padding: 8px; font-family: inherit;";
    const container = document.getElementById('lista-aprimoramentos-modal');
    
    const div = document.createElement('div');
    div.className = 'sub-item-form aprimoramento-item';
    div.style.cssText = 'display: flex; gap: 10px; align-items: flex-start; margin-bottom: 10px; background: #1a1a1a; padding: 10px; border-radius: 4px;';
    
    div.innerHTML = `
        <input type="text" class="aprim-custo" placeholder="Ex: +2 PM" style="${swalInputDark}; width: 100px; flex-shrink: 0;">
        <textarea class="aprim-desc" placeholder="Descrição do aprimoramento..." style="${swalInputDark}; flex: 1; resize: vertical;"></textarea>
        <button type="button" onclick="this.closest('.aprimoramento-item').remove()" style="background: transparent; color: #ff4d4d; border: none; font-size: 1.2rem; cursor: pointer; flex-shrink: 0; margin-top: 5px;">
            <i class="fa-solid fa-trash"></i>
        </button>
    `;
    container.appendChild(div);
};

function excluirMagia(nome) {
    Swal.fire({
        title: 'Excluir Magia?',
        text: `Tem certeza que deseja excluir "${nome}"? Isso não pode ser desfeito.`,
        icon: 'warning',
        background: '#111',
        color: '#fff',
        allowOutsideClick: false,
        showCloseButton: true,
        showCancelButton: true,
        confirmButtonColor: '#890000',
        cancelButtonColor: '#444',
        confirmButtonText: 'Sim, excluir!',
        cancelButtonText: 'Cancelar',
        customClass: { popup: 'popup-borda-vermelha' }
    }).then((result) => {
        if (result.isConfirmed) {
            const persoId = document.getElementById('personagem-id').value || window.location.pathname.split('/').pop();
            
            fetch(`/personagem/${persoId}/atualizar-multiplos`, {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ campos: { [`magia.${nome}`]: null } })
            }).then(() => {
                Swal.fire({
                    icon: 'success',
                    title: 'Excluída!',
                    background: '#111',
                    color: '#fff',
                    showConfirmButton: false,
                    customClass: { popup: 'popup-borda-vermelha' },
                    timer: 1500
                })
                .then(() => recarregarAbaDinamicamente('aba-magias'));
            });
        }
    });
}

function interpretarRolagem(expressao) {
    let exprFormatada = expressao.replace(/\s+/g, '').toLowerCase().replace(/-/g, '+-');
    const termos = exprFormatada.split('+');

    let totalGeral = 0;
    let descricoes = [];

    for (let termo of termos) {
        if (!termo) continue;

        let multiplicador = 1;
        if (termo.startsWith('-')) {
            multiplicador = -1;
            termo = termo.substring(1);
        }

        const regexDado = /^(\d*)d(\d+)(k(\d+))?$/;
        const match = termo.match(regexDado);

        if (match) {
            let qtd = parseInt(match[1]) || 1;
            let faces = parseInt(match[2]);
            let keep = match[4] ? parseInt(match[4]) : qtd;

            let rolagens = [];
            for (let i = 0; i < qtd; i++) {
                rolagens.push(Math.floor(Math.random() * faces) + 1);
            }

            let rolagensUsadas = [...rolagens];
            if (keep < qtd) {
                rolagensUsadas.sort((a, b) => b - a); 
                rolagensUsadas = rolagensUsadas.slice(0, keep);
            }

            let somaTermo = rolagensUsadas.reduce((a, b) => a + b, 0);
            totalGeral += (somaTermo * multiplicador);

            let sinalStr = multiplicador < 0 ? '-' : '+';
            let detalheStr = `${sinalStr} ${rolagens.join(', ')}`;
            if (keep < qtd) detalheStr += `k${keep} `;
            else if (qtd > 1) detalheStr += ` `;
            
            descricoes.push(detalheStr);

        } else if (!isNaN(termo)) {
            let valor = parseInt(termo) * multiplicador;
            totalGeral += valor;
            let sinalStr = valor < 0 ? '-' : '+';
            descricoes.push(`${sinalStr} ${Math.abs(valor)}`);
        } else {
            throw new Error("Formato de dado inválido!");
        }
    }

    let textoDetalhe = descricoes.join(' ').replace(/^\+\s*/, '');
    textoDetalhe += ` = ${totalGeral}`;
    
    return { total: totalGeral, textoFinal: textoDetalhe };
}

async function rolarDadoCustom(idPassado, nomePassado, nomeRolagem) {
    const input = document.getElementById('input-dado-custom');
    const expressao = input.value;
    if (!expressao) return;

    let resultado;
    
    try {
        resultado = interpretarRolagem(expressao);
    } catch (e) {
        Swal.fire({
            icon: 'error',
            title: 'Erro!',
            text: 'Formato inválido. Use 1d20+5 ou 3d20k1',
            background: '#111', 
            color: '#fff', 
            confirmButtonColor: '#890000'
        });
        return;
    }

    Swal.fire({
        title: nomeRolagem,
        html: `<div style="font-size: 3rem; font-weight: bold; color: #fff;">${resultado.total}</div>
               <div style="color: #aaa; font-size: 1.1rem; margin-top: 10px;">${expressao} &rarr; ${resultado.textoFinal}</div>`,
        background: '#111',
        color: '#fff',
        position: 'bottom-end',
        backdrop: false,      
        showConfirmButton: false, 
        showCloseButton: true,
        width: '400px',
        padding: '10px',
        customClass: {
            popup: 'popup-borda-vermelha'
        }
    });

    input.value = '';

    const campId = document.getElementById('hidden-campanha-id')?.value;
    const persoNome = document.getElementById('hidden-perso-nome')?.value || nomePassado;

    await registrarRolagemHistorico(nomeRolagem, `${expressao}: ${resultado.textoFinal}`);
}

const swalInputDarkStyle = "width: 100%; margin: 5px 0 0 0; box-sizing: border-box; background-color: #222; border: 1px solid #444; color: #fff; border-radius: 4px; padding: 10px; font-family: inherit;";
const inputStyle = "width: 100%; margin: 5px 0 0 0; box-sizing: border-box; background-color: #222; border: 1px solid #444; color: #fff; border-radius: 4px; padding: 8px; font-family: inherit;";

function criarHabilidade() {
    const posicoesHabs = Array.from(document.querySelectorAll('#lista-habilidades-sortable .habilidade-card'))
                              .map(c => parseInt(c.dataset.posicao) || 0);
    const novaPosicao = posicoesHabs.length > 0 ? Math.max(...posicoesHabs) + 1 : 0;
    
    abrirModalHabilidade(false, '', '', '', novaPosicao);
}

function editarHabilidade(nomeAtual, tagAtual, botaoElemento) {
    const card = botaoElemento.closest('.habilidade-card');
    
    const divDescricao = card.querySelector('.texto-desc-hab');
    const descAtual = divDescricao ? divDescricao.innerHTML : '';
    
    const posicaoReal = card ? card.getAttribute('data-posicao') : 0;

    abrirModalHabilidade(true, nomeAtual, tagAtual, descAtual, posicaoReal);
}

let quillHab;

function abrirModalHabilidade(isEdit, nomeAtual, tagAtual, descAtual, posicaoAtual) {

    const classeAtual = document.getElementById('hidden-classe-nome')?.value || 'Classe';
    const opcoesTag = ['Combate', 'Destino', 'Magia', 'Concedidos', 'Tormenta', 'Grupo', `Poder de ${classeAtual}`];
    
    let tagEhPerso = tagAtual && !opcoesTag.includes(tagAtual);
    let tagValor = tagAtual || opcoesTag[0];

    let selectTagHTML = `<select id="swal-hab-tag-select" style="${swalInputDarkStyle}">`;
    opcoesTag.forEach(t => {
        selectTagHTML += `<option value="${t}" ${tagValor === t ? 'selected' : ''}>${t}</option>`;
    });
    selectTagHTML += `<option value="Outros" ${tagEhPerso ? 'selected' : ''}>Outros</option></select>`;

    Swal.fire({
        title: isEdit ? 'Editar Habilidade' : 'Nova Habilidade',
        width: '800px',
        html: `
            <div style="text-align: left; margin-bottom: 15px;">
                <label style="color: #aaa; font-size: 0.8rem; text-transform: uppercase;">Nome</label>
                <input id="swal-hab-nome" value="${nomeAtual}" style="${swalInputDarkStyle}" placeholder="Ex: Foco em Arma">
            </div>
            <div style="text-align: left; margin-bottom: 15px;">
                <label style="color: #aaa; font-size: 0.8rem; text-transform: uppercase;">Tag</label>
                ${selectTagHTML}
            </div>
            <div id="container-hab-tag-perso" style="display: ${tagEhPerso ? 'block' : 'none'}; text-align: left; margin-bottom: 15px;">
                <label style="color: #aaa; font-size: 0.8rem; text-transform: uppercase;">Tag Personalizada</label>
                <input id="swal-hab-tag-perso" value="${tagEhPerso ? tagAtual : ''}" placeholder="Ex: Poder de Bardo" style="${swalInputDarkStyle}">
            </div>
            <div style="text-align: left;">
                <label style="color: #aaa; font-size: 0.8rem; text-transform: uppercase;">Descrição</label>
                <div class="info-rich-group">
                    <div id="editor-habilidade-rich"></div>
                    <input type="hidden" name="descricao" id="hidden-hab-descricao">
                </div>
            </div>
        `,
        background: '#111',
        color: '#fff',
        allowOutsideClick: false,
        showCloseButton: true,
        showCancelButton: true,
        cancelButtonText: 'Cancelar',
        confirmButtonText: 'Salvar',
        confirmButtonColor: '#890000',
        cancelButtonColor: '#444',
        customClass: { popup: 'popup-borda-vermelha' },
        didOpen: () => {
            quillHab = new Quill('#editor-habilidade-rich', {
                theme: 'snow',
                modules: { toolbar: [['bold', 'italic', 'underline'], ['clean']] }
            });
            quillHab.root.innerHTML = descAtual || ''; 

            const selTag = document.getElementById('swal-hab-tag-select');
            const boxPerso = document.getElementById('container-hab-tag-perso');
            selTag.addEventListener('change', (e) => {
                if (e.target.value === 'Outros') boxPerso.style.display = 'block';
                else boxPerso.style.display = 'none';
            });
        },
        
        preConfirm: () => {
            const nomeDigitado = document.getElementById('swal-hab-nome').value.trim();
            if (!nomeDigitado) {
                Swal.showValidationMessage('O nome é obrigatório!');
                return false;
            }
            
            return {
                novoNome: nomeDigitado,
                novaTag: document.getElementById('swal-hab-tag-select').value === 'Outros' 
                         ? document.getElementById('swal-hab-tag-perso').value.trim() 
                         : document.getElementById('swal-hab-tag-select').value,
                novaDesc: quillHab.root.innerHTML
            }
        }
    }).then((result) => {
        if (result.isConfirmed) {
            const dados = result.value;
            const persoId = document.getElementById('personagem-id').value || window.location.pathname.split('/').pop();
            let atualizacoes = {};
            
            if (isEdit && nomeAtual !== dados.novoNome) {
                atualizacoes[`habilidades.${nomeAtual}`] = null; 
            }
            
            let novaHabilidadeData = {
                descricao: dados.novaDesc,
                tag: dados.novaTag
            };

            const pos = parseInt(posicaoAtual);
            if (!isNaN(pos)) {
                novaHabilidadeData.posicao = pos;
            }

            atualizacoes[`habilidades.${dados.novoNome}`] = novaHabilidadeData;

            fetch(`/personagem/${persoId}/atualizar-multiplos`, {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ campos: atualizacoes })
            }).then(() => {
                Swal.fire({
                    icon: 'success',
                    title: 'Salvo!',
                    background: '#111',
                    color: '#fff',
                    showConfirmButton: false,
                    customClass: { popup: 'popup-borda-vermelha' },
                    timer: 1500
                })
                .then(() => recarregarAbaDinamicamente('aba-habilidades')); 
            });
        }
    });
}

function excluirHabilidade(nome) {
    Swal.fire({
        title: 'Excluir Habilidade?',
        text: `Tem certeza que deseja excluir "${nome}"? Isso não pode ser desfeito.`,
        icon: 'warning',
        background: '#111',
        color: '#fff',
        allowOutsideClick: false,
        showCloseButton: true,
        showCancelButton: true,
        confirmButtonColor: '#890000',
        cancelButtonColor: '#444',
        confirmButtonText: 'Sim, excluir!',
        cancelButtonText: 'Cancelar',
        customClass: { popup: 'popup-borda-vermelha' }
    }).then((result) => {
        if (result.isConfirmed) {
            const persoId = document.getElementById('personagem-id').value || window.location.pathname.split('/').pop();
            
            fetch(`/personagem/${persoId}/atualizar-multiplos`, {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ campos: { [`habilidades.${nome}`]: null } })
            }).then(() => {
                Swal.fire({
                    icon: 'success',
                    title: 'Excluída!',
                    background: '#111',
                    color: '#fff',
                    showConfirmButton: false,
                    timer: 1500,
                    customClass: { popup: 'popup-borda-vermelha' }
                })
                .then(() => recarregarAbaDinamicamente('aba-habilidades'));
            });
        }
    });
}

const LISTA_PERICIAS = [
    "ACROBACIA+",
    "ADESTRAMENTO*",
    "ATLETISMO",
    "ATUAÇÃO",
    "CAVALGAR",
    "CONHECIMENTO*",
    "CURA",
    "DIPLOMACIA",
    "ENGANAÇÃO",
    "FORTITUDE",
    "FURTIVIDADE+",
    "GUERRA*",
    "INICIATIVA",
    "INTIMIDAÇÃO",
    "INTUIÇÃO",
    "INVESTIGAÇÃO",
    "JOGATINA*",
    "LADINAGEM*+",
    "LUTA",
    "MISTICISMO*",
    "NOBREZA*",
    "OFÍCIO*",
    "PERCEPÇÃO",
    "PILOTAGEM*",
    "PONTARIA",
    "REFLEXOS",
    "RELIGIÃO*",
    "SOBREVIVÊNCIA",
    "VONTADE"
  ];

const LISTA_ATRIBUTOS = [
    "Nenhum",
    "Força", 
    "Destreza", 
    "Constituição", 
    "Inteligência", 
    "Sabedoria", 
    "Carisma"
];

function criarAtaque() {
    abrirModalAtaque(false, '', '', '', 20, 2, 0, '-', '-', 'Corpo a Corpo', 'Luta', 'Força', 'Normal');
}

function editarAtaque(nome, dano, danoSec, margem, mult, bonus, tipo, alcance, proposito, pericia, somaAttr, modoAtaque) {
    abrirModalAtaque(true, nome, dano, danoSec, margem, mult, bonus, tipo, alcance, proposito, pericia, somaAttr, modoAtaque);
}

function abrirModalAtaque(isEdit, nomeAtual, danoAtual, danoSecAtual, margemAtual, multAtual, bonusAtual, tipoAtual, alcanceAtual, propositoAtual, periciaAtual, somaAttrAtual, modoAtaque) {
    let opcoesPericia = LISTA_PERICIAS.map(p => 
        `<option value="${p}" ${periciaAtual.toUpperCase() === p ? 'selected' : ''}>${p}</option>`
    ).join('');

    let opcoesAtributo = LISTA_ATRIBUTOS.map(a => 
        `<option value="${a}" ${somaAttrAtual === a ? 'selected' : ''}>${a}</option>`
    ).join('');

    const opcoesAlcance = ['-', 'Curto (9m)', 'Médio (30m)', 'Longo (90m)'];
    let alcancePerso = alcanceAtual && !opcoesAlcance.includes(alcanceAtual);
    let selectAlcanceHTML = `<select id="swal-atk-alcance" style="${inputStyle}">`;
    opcoesAlcance.forEach(a => {
        selectAlcanceHTML += `<option value="${a}" ${alcanceAtual === a ? 'selected' : ''}>${a}</option>`;
    });
    selectAlcanceHTML += `<option value="Outros" ${alcancePerso ? 'selected' : ''}>Outros</option></select>`;

    const opcoesProposito = ['Corpo a Corpo', 'Ataque a Distância (Arremesso)', 'Ataque a Distância (Disparo)'];
    let selectPropositoHTML = `<select id="swal-atk-proposito" style="${inputStyle}">`;
    opcoesProposito.forEach(p => {
        selectPropositoHTML += `<option value="${p}" ${propositoAtual === p ? 'selected' : ''}>${p}</option>`;
    });
    selectPropositoHTML += `</select>`;

    let selectTipoAtaque = `
        <select id="swal-atk-tipo-ataque" style="${inputStyle}">
            <option value="Normal" ${modoAtaque === 'Normal' || !modoAtaque ? 'selected' : ''}>Normal</option>
            <option value="Apenas Teste" ${modoAtaque === 'Apenas Teste' ? 'selected' : ''}>Apenas Teste</option>
            <option value="Apenas Dano" ${modoAtaque === 'Apenas Dano' ? 'selected' : ''}>Apenas Dano</option>
        </select>
    `;

    Swal.fire({
        title: isEdit ? 'Editar Ataque Extra' : 'Novo Ataque Extra',
        width: '650px',
        html: `
            <div style="display: grid; grid-template-columns: 1fr 1fr; gap: 15px; text-align: left; font-size: 0.85rem;">
                <div style="grid-column: span 2;">
                    <label style="color: #aaa; text-transform: uppercase;">Nome</label>
                    <input id="swal-atk-nome" value="${nomeAtual}" style="${inputStyle}" placeholder="Ex: Ataque de Espada Longa">
                </div>
                <div>
                    <label style="color: #aaa; text-transform: uppercase;">Tipo de Ataque</label>
                    ${selectTipoAtaque}
                </div>
                <div id="div-atk-proposito">
                    <label style="color: #aaa; text-transform: uppercase;">Propósito</label>
                    ${selectPropositoHTML}
                </div>
                <div id="div-atk-bonus">
                    <label style="color: #aaa; text-transform: uppercase;">Bônus no Teste</label>
                    <input id="swal-atk-bonus" type="number" value="${bonusAtual}" style="${inputStyle}">
                </div>
                <div id="div-atk-pericia">
                    <label style="color: #aaa; text-transform: uppercase;">Perícia Utilizada</label>
                    <select id="swal-atk-pericia" style="${inputStyle}">${opcoesPericia}</select>
                </div>
                <div id="div-atk-dano">
                    <label style="color: #aaa; text-transform: uppercase;">Dano (Multiplicável)</label>
                    <input id="swal-atk-dano" value="${danoAtual}" style="${inputStyle}">
                </div>
                <div id="div-atk-danosec">
                    <label style="color: #aaa; text-transform: uppercase;">Dano Sec. (Não Multiplicável)</label>
                    <input id="swal-atk-danosec" value="${danoSecAtual}" style="${inputStyle}">
                </div>
                <div id="div-atk-margem">
                    <label style="color: #aaa; text-transform: uppercase;">Margem de Ameaça</label>
                    <input id="swal-atk-margem" type="number" value="${margemAtual}" style="${inputStyle}">
                </div>
                <div id="div-atk-mult">
                    <label style="color: #aaa; text-transform: uppercase;">Multiplicador</label>
                    <input id="swal-atk-mult" value="${multAtual}" style="${inputStyle}">
                </div>
                <div id="div-atk-tipo">
                    <label style="color: #aaa; text-transform: uppercase;">Tipo de Dano</label>
                    <input id="swal-atk-tipo" value="${tipoAtual}" style="${inputStyle}">
                </div>
                <div id="div-atk-alcance">
                    <label style="color: #aaa; text-transform: uppercase;">Alcance</label>
                    ${selectAlcanceHTML}
                </div>
                <div id="container-atk-alcance-perso" style="display: ${alcancePerso ? 'block' : 'none'}; grid-column: span 2;">
                    <label style="color: #aaa; text-transform: uppercase;">Alcance Personalizado</label>
                    <input id="swal-atk-alcance-perso" value="${alcancePerso ? alcanceAtual : ''}" placeholder="Ex: 15m" style="${inputStyle}">
                </div>
                <div id="div-atk-attr">
                    <label style="color: #aaa; text-transform: uppercase;">Soma Atributo</label>
                    <select id="swal-atk-attr" style="${inputStyle}">${opcoesAtributo}</select>
                </div>
            </div>
        `,
        background: '#111',
        color: '#fff',
        allowOutsideClick: false,
        showCloseButton: true,
        showCancelButton: true,
        cancelButtonText: 'Cancelar',
        confirmButtonText: 'Salvar',
        confirmButtonColor: '#890000',
        cancelButtonColor: '#444',
        customClass: { popup: 'popup-borda-vermelha' },
        didOpen: () => {
            const selAlcance = document.getElementById('swal-atk-alcance');
            const boxPerso = document.getElementById('container-atk-alcance-perso');
            
            selAlcance.addEventListener('change', (e) => {
                if (e.target.value === 'Outros') boxPerso.style.display = 'block';
                else boxPerso.style.display = 'none';
            });

            const selTipoAtaque = document.getElementById('swal-atk-tipo-ataque');
            
            const atualizarVisibilidade = () => {
                const tipo = selTipoAtaque.value;

                const divProposito = document.getElementById('div-atk-proposito');
                const divBonus = document.getElementById('div-atk-bonus');
                const divDano = document.getElementById('div-atk-dano');
                const divDanoSec = document.getElementById('div-atk-danosec');
                const divMargem = document.getElementById('div-atk-margem');
                const divMult = document.getElementById('div-atk-mult');
                const divTipoDano = document.getElementById('div-atk-tipo');
                const divAlcance = document.getElementById('div-atk-alcance');
                const divAttr = document.getElementById('div-atk-attr');
                const divPericia = document.getElementById('div-atk-pericia');

                [divProposito, divBonus, divDano, divDanoSec, divMargem, divMult, divTipoDano, divAlcance, divAttr, divPericia].forEach(d => d.style.display = 'block');

                if (tipo === 'Apenas Teste') {
                    divDano.style.display = 'none';
                    divDanoSec.style.display = 'none';
                    divMargem.style.display = 'none';
                    divMult.style.display = 'none';
                    divTipoDano.style.display = 'none';
                    divAlcance.style.display = 'none';
                    divAttr.style.display = 'none';
                    divProposito.style.display = 'none';
                    boxPerso.style.display = 'none'; 
                } else if (tipo === 'Apenas Dano') {
                    divProposito.style.display = 'none';
                    divBonus.style.display = 'none';
                    divMargem.style.display = 'none';
                    divMult.style.display = 'none';
                    divPericia.style.display = 'none';
                }
            };

            selTipoAtaque.addEventListener('change', atualizarVisibilidade);
            atualizarVisibilidade();
        },
        preConfirm: () => {
            const nomeVal = document.getElementById('swal-atk-nome').value.trim();
            if (!nomeVal) {
                Swal.showValidationMessage('O nome do Ataque é obrigatório!');
                return false;
            }

            const selAlcance = document.getElementById('swal-atk-alcance').value;
            const alcanceFinal = selAlcance === 'Outros' ? document.getElementById('swal-atk-alcance-perso').value.trim() : selAlcance;

            return {
                nome: nomeVal,
                dano: document.getElementById('swal-atk-dano').value,
                danoSecundario: document.getElementById('swal-atk-danosec').value,
                margemAmeaca: document.getElementById('swal-atk-margem').value,
                multiplicador: document.getElementById('swal-atk-mult').value,
                bonus: document.getElementById('swal-atk-bonus').value,
                tipoDano: document.getElementById('swal-atk-tipo').value,
                alcance: alcanceFinal,
                proposito: document.getElementById('swal-atk-proposito').value,
                somaAtributo: document.getElementById('swal-atk-attr').value,
                periciaDiferente: document.getElementById('swal-atk-pericia').value,
                modoAtaque: document.getElementById('swal-atk-tipo-ataque').value,
                equipado: true,
                tipo: 'extra'
            }
        }
    }).then((result) => {
        if (result.isConfirmed) {
            const ataqueNovo = result.value;
            const ataqueAntigo = { nome: isEdit ? nomeAtual : '' };
            const persoId = document.getElementById('personagem-id').value || window.location.pathname.split('/').pop();
            
            fetch(`/api/personagem/${persoId}/editar-ataque-extra`, {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ 
                    ataqueAntigo: ataqueAntigo,
                    ataqueNovo: ataqueNovo 
                })
            }).then(() => {
                Swal.fire({
                    icon: 'success',
                    title: 'Salvo!',
                    background: '#111',
                    color: '#fff',
                    showConfirmButton: false,
                    timer: 1500,
                    customClass: { popup: 'popup-borda-vermelha' }
                })
                .then(() => recarregarAbaDinamicamente('aba-ataques'));
            });
        }
    });
}

function excluirAtaque(nomeAtaque) {
    Swal.fire({
        title: 'Excluir Ataque?',
        text: `Tem certeza que deseja excluir "${nomeAtaque}"?`,
        icon: 'warning',
        background: '#111',
        color: '#fff',
        allowOutsideClick: false,
        showCloseButton: true,
        showCancelButton: true,
        confirmButtonColor: '#890000',
        cancelButtonColor: '#444',
        confirmButtonText: 'Sim, excluir!',
        cancelButtonText: 'Cancelar',
        customClass: { popup: 'popup-borda-vermelha' }
    }).then((result) => {
        if (result.isConfirmed) {
            const persoId = document.getElementById('personagem-id').value || window.location.pathname.split('/').pop();
            
            fetch(`/api/personagem/${persoId}/excluir-ataque-extra`, {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ nomeParaExcluir: nomeAtaque })
            }).then(() => {
                Swal.fire({
                    icon: 'success',
                    title: 'Excluído!',
                    background: '#111',
                    color: '#fff',
                    showConfirmButton: false,
                    timer: 1500,
                    customClass: { popup: 'popup-borda-vermelha' }
                })
                .then(() => recarregarAbaDinamicamente('aba-ataques'));
            });
        }
    });
}

async function recarregarAbaDinamicamente(abaId) {
    try {
        const response = await fetch(window.location.href);
        const html = await response.text();
        
        const parser = new DOMParser();
        const doc = parser.parseFromString(html, 'text/html');

        const novoConteudo = doc.getElementById(abaId);
        const containerAtual = document.getElementById(abaId);

        if (novoConteudo && containerAtual) {
            containerAtual.innerHTML = novoConteudo.innerHTML;

            const scripts = containerAtual.querySelectorAll('script');
            scripts.forEach(script => {
                try {
                    eval(script.innerText);
                } catch(e) {
                    console.error("Erro ao atualizar script da aba:", e);
                }
            });

            if (abaId === 'aba-habilidades' && typeof inicializarSortableHabilidades === 'function') {
                inicializarSortableHabilidades();
            }
        }
    } catch (error) {
        console.error("Erro ao recarregar a aba dinamicamente:", error);
        location.reload();
    }
}

async function atualizarTibares(input) {
    const persoId = window.location.pathname.split('/').pop();
    const valorTibares = parseInt(input.value) || 0; 
    
    input.value = valorTibares; 

    try {
        await fetch(`/api/personagem/${persoId}/atualizar-status`, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ "inventario.tibares": valorTibares }) 
        });
    } catch (error) {
        console.error("Erro ao salvar tibares:", error);
    }
}

function filtrarEquipamentos() {
    let input = document.getElementById('buscaItens').value.toLowerCase().trim();
    
    let container = document.getElementById('lista-itens-container');
    
    if (!container) return; 
    
    let cards = container.querySelectorAll('.habilidade-card'); 
    let encontrou = 0;

    let msgAntiga = document.getElementById('msg-vazia-equips');
    if (msgAntiga) msgAntiga.remove();

    cards.forEach(card => {
        let nome = card.querySelector('h4').innerText.toLowerCase();
        
        if (nome.includes(input)) {
            card.style.display = "block";
            encontrou++;
        } else {
            card.style.display = "none";
        }
    });

    if (encontrou === 0 && cards.length > 0) {
        let msg = document.createElement('span');
        msg.id = 'msg-vazia-equips';
        msg.style.color = '#888';
        msg.style.fontStyle = 'italic';
        msg.style.fontSize = '0.9rem';
        msg.style.textAlign = 'center';
        msg.style.marginTop = '10px';
        msg.style.display = 'block';
        msg.innerText = 'Nenhum equipamento encontrado.';
        container.appendChild(msg);
    }
}

function criarEquipamento() {
    abrirModalEquipamento(false, { categoria: 'Armas' });
}

function editarEquipamento(nomeStr, itemJSONEncoded) {
    let itemData = {};
    
    try {
        if (window.inventarioData && window.inventarioData[nomeStr]) {
            itemData = window.inventarioData[nomeStr];
        } 
        else if (itemJSONEncoded) {
            let jsonDecoded = typeof itemJSONEncoded === 'string' && itemJSONEncoded.includes('%') 
                ? decodeURIComponent(itemJSONEncoded) 
                : itemJSONEncoded;
                
            itemData = typeof jsonDecoded === 'string' ? JSON.parse(jsonDecoded) : jsonDecoded;
        }
    } catch (e) {
        console.error("Erro ao fazer parse dos dados do item", e);
        Swal.fire({
            icon: 'error', 
            title: 'Erro de Leitura', 
            text: 'Não foi possível ler os dados deste item. Tente recarregar a página.',
            background: '#111', 
            color: '#fff',
            confirmButtonColor: '#890000'
        });
        return;
    }

    abrirModalEquipamento(true, itemData);
}

function excluirEquipamento(nome, tipo, idItem) { 
    Swal.fire({
        title: 'Excluir Equipamento?',
        text: `Tem certeza que deseja excluir "${nome}"?`,
        icon: 'warning',
        background: '#111',
        color: '#fff',
        allowOutsideClick: false,
        showCancelButton: true,
        confirmButtonColor: '#890000',
        cancelButtonColor: '#444',
        confirmButtonText: 'Sim, excluir!',
        cancelButtonText: 'Cancelar',
        customClass: { popup: 'popup-borda-vermelha' }
    }).then((result) => {
        if (result.isConfirmed) {
            const persoId = window.location.pathname.split('/').pop();
            
            fetch(`/api/personagem/${persoId}/excluir-equipamento`, {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ nome: nome, tipo: tipo, id: idItem })
            }).then(() => {
                Swal.fire({
                    icon: 'success',
                    title: 'Excluído!',
                    background: '#111',
                    color: '#fff',
                    showConfirmButton: false,
                    timer: 1500,
                    customClass: { popup: 'popup-borda-vermelha' }
                })
                .then(() => recarregarAbaDinamicamente('aba-inventario'));
            });
        }
    });
}

let quillEquipamento;

function abrirModalEquipamento(isEdit, item) {
    const inputStyle = "width: 100%; margin: 5px 0 0 0; box-sizing: border-box; background-color: #222; border: 1px solid #444; color: #fff; border-radius: 4px; padding: 8px; font-family: inherit;";
    const labelStyle = "color: #aaa; text-transform: uppercase; font-size: 0.8rem;";
    
    const idAtual = item.id || null;
    const nomeAtual = item.nome || '';
    const descAtual = item.descricao || '';
    
    const tipoAtual = (item.tipo || 'Armas').trim();
    const categoriaAtual = (item.categoria || '').trim();

    const mapOptions = (arr, valAtual) => arr.map(c => {
        const isSelected = String(valAtual || '').toLowerCase() === String(c).toLowerCase();
        return `<option value="${c}" ${isSelected ? 'selected' : ''}>${c}</option>`;
    }).join('');

    const optTipo = mapOptions(['Armas', 'Armaduras', 'Escudos', 'Acessórios', 'Munições', 'Gerais'], tipoAtual);
    
    const optCatGeral = mapOptions(['Equipamentos de Aventura', 'Ferramentas', 'Vestuários', 'Esotéricos', 'Alquímicos', 'Aparatos', 'Alimentações', 'Animais', 'Veículos'], categoriaAtual || 'Equipamentos de Aventura');
    const optCatArmadura = mapOptions(['Armadura Leve', 'Armadura Pesada'], categoriaAtual || 'Armadura Leve');
    const optCatArma = mapOptions(['Arma Simples', 'Arma Marcial', 'Arma Exótica', 'Arma de Fogo', 'Arma Natural', 'Desarmado'], categoriaAtual || 'Arma Simples');
    
    const optProposito = mapOptions(['Corpo a Corpo', 'Ataque a Distância (Arremesso)', 'Ataque a Distância (Disparo)'], item.proposito);
    const optEmpunhadura = mapOptions(['Leve', 'Uma Mão', 'Duas Mãos'], item.empunhadura);
    const optSomaAttr = mapOptions(['Não', 'Força', 'Destreza', 'Constituição', 'Inteligência', 'Sabedoria', 'Carisma'], item.somaAtributo);
    
    const opcoesAlcance = ['-', 'Curto (9m)', 'Médio (30m)', 'Longo (90m)'];
    const alcancePerso = item.alcance && !opcoesAlcance.includes(item.alcance);
    let optAlcance = mapOptions(opcoesAlcance, item.alcance);
    optAlcance += `<option value="Outros" ${alcancePerso ? 'selected' : ''}>Outros</option>`;

    const tiposDano = ['Ácido', 'Corte', 'Eletricidade', 'Essência', 'Fogo', 'Frio', 'Impacto', 'Luz', 'Perfuração', 'Psíquico', 'Trevas'];
    const tipoDanoPerso = item.tipoDano && !tiposDano.includes(item.tipoDano);
    let optTipoDano = mapOptions(tiposDano, item.tipoDano);
    optTipoDano += `<option value="Outros" ${tipoDanoPerso ? 'selected' : ''}>Outros</option>`;

    const periciasList = typeof LISTA_PERICIAS !== 'undefined' ? LISTA_PERICIAS : [];
    const optPericia = mapOptions(['PADRÃO'].concat(periciasList), item.periciaDiferente || 'PADRÃO');

    const melhoriasDisponiveis = window.melhoriasDisponiveis || [];
    const encantamentosDisponiveis = window.encantamentosDisponiveis || [];
    
    const gerarCheckboxes = (listaBase, listaItemData, inputName) => {
        if (!listaBase || !listaBase.length) return `<span style="color:#888; font-style:italic; display: block; padding: 10px; grid-column: span 2;">Nenhuma opção carregada.</span>`;
        
        return listaBase.map(m => {
            const estaMarcada = listaItemData && listaItemData.some(itemM => itemM.id === m.id);
            const automacao = m.automa || m.regrasAutomacao || [];
            const regrasString = JSON.stringify(automacao).replace(/"/g, '&quot;');
            const tipos = m.tiposPermitidos ? m.tiposPermitidos.join(',') : '';

            const corBorda = estaMarcada ? '#ff4d4d' : '#444';
            const corFundo = estaMarcada ? 'rgba(255, 77, 77, 0.08)' : '#222';

            return `
                <label class="opcao-melhoria" data-tipos="${tipos}" style="display: flex; gap: 10px; align-items: flex-start; padding: 12px; border: 1px solid ${corBorda}; border-radius: 6px; background-color: ${corFundo}; cursor: pointer; transition: all 0.2s; margin: 0;">
                    <input type="checkbox" id="chk-${inputName}-${m.id}" class="${inputName}-chk chk-automacao" value="${m.id}" 
                           data-automa="${regrasString}" 
                           onchange="
                               alternarMelhoriaModal(this);
                               this.parentElement.style.borderColor = this.checked ? '#ff4d4d' : '#444';
                               this.parentElement.style.backgroundColor = this.checked ? 'rgba(255, 77, 77, 0.08)' : '#222';
                           " 
                           ${estaMarcada ? 'checked' : ''} style="margin-top: 4px; transform: scale(1.1); cursor: pointer; accent-color: #ff4d4d;">
                    
                    <div style="color: #fff; font-size: 0.85rem; line-height: 1.4; pointer-events: none;">
                        <strong style="color: #fff; font-size: 0.95rem;">${m.nome}</strong><br>
                        <small style="color: #aaa; display: block; margin-top: 6px;">${m.descricao}</small>
                    </div>
                </label>
            `;
        }).join('');
    };

    const HTMLMelhorias = gerarCheckboxes(melhoriasDisponiveis, item.melhorias, 'melhoria');
    const HTMLEncantamentos = gerarCheckboxes(encantamentosDisponiveis, item.encantamentos, 'encantamento');

    Swal.fire({
        title: isEdit ? 'Editar Equipamento' : 'Novo Equipamento',
        width: '800px',
        html: `
            <div style="display: grid; grid-template-columns: 1fr 1fr; gap: 15px; text-align: left; font-size: 0.85rem;">
                
                <div style="grid-column: span 2;">
                    <label style="${labelStyle}">Nome</label>
                    <input id="swal-eq-nome" value="${nomeAtual}" style="${inputStyle}">
                </div>
                
                <div>
                    <label style="${labelStyle}">Tipo do Item</label>
                    <select id="swal-eq-tipo" style="${inputStyle}" onchange="atualizarInterfaceItem()">
                        ${optTipo}
                    </select>
                </div>

                <div>
                    <label style="${labelStyle}">Espaços</label>
                    <input id="swal-eq-espacos" type="number" step="0.5" value="${item.espaco || 0}" style="${inputStyle}">
                </div>

                <div class="grp-gerais">
                    <label style="${labelStyle}">Categoria do Item</label>
                    <select id="swal-eq-catgeral" style="${inputStyle}" onchange="atualizarInterfaceItem()">${optCatGeral}</select>
                </div>

                <div class="grp-quantidade">
                    <label style="${labelStyle}">Quantidade</label>
                    <input id="swal-eq-qtd" type="number" value="${item.quantidade || 1}" style="${inputStyle}">
                </div>

                <div class="grp-armadura">
                    <label style="${labelStyle}">Categoria Armadura</label>
                    <select id="swal-eq-catarmadura" style="${inputStyle}" onchange="atualizarInterfaceItem()">${optCatArmadura}</select>
                </div>

                <div class="grp-arma">
                    <label style="${labelStyle}">Categoria Arma</label>
                    <select id="swal-eq-catarma" style="${inputStyle}" onchange="atualizarInterfaceItem()">${optCatArma}</select>
                </div>
                
                <div class="grp-arma">
                    <label style="${labelStyle}">Propósito</label>
                    <select id="swal-eq-proposito" style="${inputStyle}">${optProposito}</select>
                </div>
                <div class="grp-arma">
                    <label style="${labelStyle}">Empunhadura</label>
                    <select id="swal-eq-empunhadura" style="${inputStyle}">${optEmpunhadura}</select>
                </div>

                <div class="grp-arma">
                    <div style="display: flex; justify-content: space-between;">
                        <label style="${labelStyle}">Alcance</label>
                        <label id="lbl-alcanceArma-perso" style="color: #ff4d4d; font-size: 0.65rem; text-transform: uppercase; display: ${alcancePerso ? 'block' : 'none'};">Personalizado</label>
                    </div>
                    <div style="display: flex; gap: 8px;">
                        <select id="swal-eq-alcance" style="${inputStyle}; flex: 1;" onchange="atualizarInterfaceItem()">${optAlcance}</select>
                        <input type="text" id="input-alcanceArma-perso" value="${alcancePerso ? item.alcance : ''}" style="${inputStyle}; flex: 1; display: ${alcancePerso ? 'block' : 'none'};" placeholder="Ex: 15m">
                    </div>
                </div>

                <div class="grp-armadura grp-escudo">
                    <label style="${labelStyle}">Bônus na Defesa</label>
                    <input id="swal-eq-bonusdef" type="number" value="${item.bonusDefesa || ''}" style="${inputStyle}" placeholder="Ex: +5">
                </div>
                <div class="grp-armadura grp-escudo">
                    <label style="${labelStyle}">Penalidade de Armadura</label>
                    <input id="swal-eq-penarmadura" type="number" value="${item.penalidadeArmadura || ''}" style="${inputStyle}" placeholder="Ex: 2">
                </div>

                <div class="grp-arma grp-escudo">
                    <label style="${labelStyle}">Dano (Multiplicável)</label>
                    <input id="swal-eq-dano" type="text" value="${item.dano || ''}" style="${inputStyle}" placeholder="Ex: 1d10">
                </div>
                <div class="grp-arma grp-escudo">
                    <label style="${labelStyle}">Dano Secundário</label>
                    <input id="swal-eq-danosec" type="text" value="${item.danoSecundario || ''}" style="${inputStyle}" placeholder="Ex: 1d8">
                </div>

                <div class="grp-arma grp-escudo">
                    <div style="display: flex; justify-content: space-between;">
                        <label style="${labelStyle}">Tipo de Dano</label>
                        <label id="lbl-tipoDano-perso" style="color: #ff4d4d; font-size: 0.65rem; text-transform: uppercase; display: ${tipoDanoPerso ? 'block' : 'none'};">Personalizado</label>
                    </div>
                    <div style="display: flex; gap: 8px;">
                        <select id="swal-eq-tipodano" style="${inputStyle}; flex: 1;" onchange="atualizarInterfaceItem()">${optTipoDano}</select>
                        <input type="text" id="input-tipoDano-perso" value="${tipoDanoPerso ? item.tipoDano : ''}" style="${inputStyle}; flex: 1; display: ${tipoDanoPerso ? 'block' : 'none'};" placeholder="Ex: Divino">
                    </div>
                </div>

                <div class="grp-arma grp-escudo">
                    <label style="${labelStyle}">Soma Atributo?</label>
                    <select id="swal-eq-somaattr" style="${inputStyle}">${optSomaAttr}</select>
                </div>
                <div class="grp-arma grp-escudo">
                    <label style="${labelStyle}">Margem de Ameaça</label>
                    <input id="swal-eq-margem" type="number" value="${item.margemAmeaca || ''}" style="${inputStyle}" placeholder="Ex: 19">
                </div>
                <div class="grp-arma grp-escudo">
                    <label style="${labelStyle}">Multiplicador</label>
                    <input id="swal-eq-mult" type="text" value="${item.multiplicador || ''}" style="${inputStyle}" placeholder="Ex: 3">
                </div>
                <div class="grp-arma grp-escudo">
                    <label style="${labelStyle}">Bônus de Ataque</label>
                    <input id="swal-eq-bonusatk" type="number" value="${item.bonus || ''}" style="${inputStyle}" placeholder="Ex: 2">
                </div>
                <div class="grp-arma grp-escudo">
                    <label style="${labelStyle}">Perícia Diferente?</label>
                    <select id="swal-eq-periciadif" style="${inputStyle}">${optPericia}</select>
                </div>

                <div style="grid-column: span 2;">
                    <label style="${labelStyle}">Descrição</label>
                    <div class="info-rich-group">
                        <div id="editor-equipamento-rich" style="color: #fff; min-height: 80px;"></div>
                    </div>
                </div>

                <div style="grid-column: span 2; margin-top: 15px;">
                    <label style="${labelStyle} border-bottom: 1px solid #444; display: block; padding-bottom: 5px; margin-bottom: 10px;">Melhorias</label>
                    <div class="dropdown-melhorias-container">
                        <button type="button" class="btn-toggle-melhorias" onclick="toggleDropdownMelhoriasModal()" style="width: 100%; text-align: left; background: #333; color: #fff; border: 1px solid #444; padding: 10px; border-radius: 4px; cursor: pointer; display: flex; justify-content: space-between; align-items: center; font-family: inherit;">
                            Selecionar Melhorias do Item <i class="fa-solid fa-chevron-down seta-melhorias"></i>
                        </button>
                        <div id="lista-melhorias" class="conteudo-melhorias" style="display: none; background: #1a1a1a; padding: 15px; border: 1px solid #444; border-top: none; border-radius: 0 0 4px 4px; max-height: 350px; overflow-y: auto;">
                            <!-- Aqui começa o Grid que organiza 2x2 -->
                            <div style="display: grid; grid-template-columns: 1fr 1fr; gap: 10px;">
                                ${HTMLMelhorias}
                            </div>
                        </div>
                    </div>
                </div>

                <div style="grid-column: span 2; margin-top: 15px;">
                    <label style="${labelStyle} border-bottom: 1px solid #444; display: block; padding-bottom: 5px; margin-bottom: 10px;">Encantamentos</label>
                    <div class="dropdown-melhorias-container">
                        <button type="button" class="btn-toggle-melhorias" onclick="toggleDropdownEncantamentosModal()" style="width: 100%; text-align: left; background: #333; color: #fff; border: 1px solid #444; padding: 10px; border-radius: 4px; cursor: pointer; display: flex; justify-content: space-between; align-items: center; font-family: inherit;">
                            Selecionar Encantamentos do Item <i class="fa-solid fa-chevron-down seta-encantamentos"></i>
                        </button>
                        <div id="lista-encantamentos" class="conteudo-melhorias" style="display: none; background: #1a1a1a; padding: 15px; border: 1px solid #444; border-top: none; border-radius: 0 0 4px 4px; max-height: 350px; overflow-y: auto;">
                            <!-- Aqui começa o Grid que organiza 2x2 -->
                            <div style="display: grid; grid-template-columns: 1fr 1fr; gap: 10px;">
                                ${HTMLEncantamentos}
                            </div>
                        </div>
                    </div>
                </div>

            </div>
        `,
        background: '#111',
        color: '#fff',
        allowOutsideClick: false,
        showCloseButton: true,
        showCancelButton: true,
        confirmButtonColor: '#890000',
        cancelButtonColor: '#444',
        confirmButtonText: 'Salvar',
        cancelButtonText: 'Cancelar',
        customClass: { popup: 'popup-borda-vermelha' },
        didOpen: () => {
            atualizarInterfaceItem();
            quillEquipamento = new Quill('#editor-equipamento-rich', {
                theme: 'snow',
                modules: { 
                    toolbar: [
                        ['bold', 'italic', 'underline', 'strike'], 
                        [{ 'list': 'bullet' }], 
                        ['clean']
                    ] 
                }
            });
            quillEquipamento.root.innerHTML = descAtual || '';
        },
        preConfirm: () => {
            const nome = document.getElementById('swal-eq-nome').value.trim();
            if (!nome) {
                Swal.showValidationMessage('O nome do equipamento é obrigatório!');
                return false;
            }

            const tipoFinal = document.getElementById('swal-eq-tipo').value;
            let categoriaFinal = '';
            
            const selAlcance = document.getElementById('swal-eq-alcance').value;
            const alcanceFinal = selAlcance === 'Outros' ? document.getElementById('input-alcanceArma-perso').value : selAlcance;

            const selTipoDano = document.getElementById('swal-eq-tipodano').value;
            const tipoDanoFinal = selTipoDano === 'Outros' ? document.getElementById('input-tipoDano-perso').value : selTipoDano;

            const melhoriasMarcadas = Array.from(document.querySelectorAll('.melhoria-chk:checked')).map(el => ({ id: el.value }));
            const encantamentosMarcados = Array.from(document.querySelectorAll('.encantamento-chk:checked')).map(el => ({ id: el.value }));

            const dadosSalvos = {
                id: idAtual || Date.now().toString(), 
                nome: nome,
                tipo: tipoFinal,
                descricao: quillEquipamento.root.innerHTML,
                espaco: parseFloat(document.getElementById('swal-eq-espacos').value) || 0,
                melhorias: melhoriasMarcadas,
                encantamentos: encantamentosMarcados,
                equipado: isEdit ? item.equipado : false 
            };

            if (tipoFinal === 'Gerais') {
                categoriaFinal = document.getElementById('swal-eq-catgeral').value;
                dadosSalvos.categoria = categoriaFinal;
            } else if (tipoFinal === 'Munições') {
                dadosSalvos.quantidade = parseInt(document.getElementById('swal-eq-qtd').value) || 1;
            } else if (tipoFinal === 'Armaduras') {
                categoriaFinal = document.getElementById('swal-eq-catarmadura').value;
                dadosSalvos.categoria = categoriaFinal;
                dadosSalvos.bonusDefesa = document.getElementById('swal-eq-bonusdef').value;
                dadosSalvos.penalidadeArmadura = document.getElementById('swal-eq-penarmadura').value;
            } else if (tipoFinal === 'Escudos') {
                dadosSalvos.bonusDefesa = document.getElementById('swal-eq-bonusdef').value;
                dadosSalvos.penalidadeArmadura = document.getElementById('swal-eq-penarmadura').value;
                dadosSalvos.dano = document.getElementById('swal-eq-dano').value;
                dadosSalvos.danoSecundario = document.getElementById('swal-eq-danosec').value;
                dadosSalvos.tipoDano = tipoDanoFinal;
                dadosSalvos.somaAtributo = document.getElementById('swal-eq-somaattr').value;
                dadosSalvos.margemAmeaca = document.getElementById('swal-eq-margem').value;
                dadosSalvos.multiplicador = document.getElementById('swal-eq-mult').value;
                dadosSalvos.bonus = document.getElementById('swal-eq-bonusatk').value;
                dadosSalvos.periciaDiferente = document.getElementById('swal-eq-periciadif').value;
            } else if (tipoFinal === 'Armas') {
                categoriaFinal = document.getElementById('swal-eq-catarma').value;
                dadosSalvos.categoria = categoriaFinal;
                dadosSalvos.proposito = document.getElementById('swal-eq-proposito').value;
                dadosSalvos.empunhadura = document.getElementById('swal-eq-empunhadura').value;
                dadosSalvos.alcance = alcanceFinal;
                dadosSalvos.dano = document.getElementById('swal-eq-dano').value;
                dadosSalvos.danoSecundario = document.getElementById('swal-eq-danosec').value;
                dadosSalvos.tipoDano = tipoDanoFinal;
                dadosSalvos.somaAtributo = document.getElementById('swal-eq-somaattr').value;
                dadosSalvos.margemAmeaca = document.getElementById('swal-eq-margem').value;
                dadosSalvos.multiplicador = document.getElementById('swal-eq-mult').value;
                dadosSalvos.bonus = document.getElementById('swal-eq-bonusatk').value;
                dadosSalvos.periciaDiferente = document.getElementById('swal-eq-periciadif').value;
            }

            return {
                isEdit: isEdit,
                idAntigo: idAtual, 
                nomeAntigo: nomeAtual,
                tipoAntigo: tipoAtual, 
                novoItem: {
                    nome: nome,
                    dados: dadosSalvos
                }
            };
        }
    }).then((result) => {
        if (result.isConfirmed) {

            const payload = result.value;
            const persoId = window.location.pathname.split('/').pop();

            fetch(`/api/personagem/${persoId}/salvar-equipamento`, {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify(payload)
            }).then(async () => {
                await Swal.fire({
                    icon: 'success', 
                    title: 'Salvo!', 
                    background: '#111', 
                    color: '#fff', 
                    showConfirmButton: false, 
                    customClass: { popup: 'popup-borda-vermelha' },
                    timer: 1500
                });

                await recarregarAbaDinamicamente('aba-inventario');

                const tipoItem = payload.novoItem.dados.tipo;
                if (['Armas', 'Escudos'].includes(tipoItem)) {
                    await recarregarAbaDinamicamente('aba-ataques');
                }
                
            }).catch(err => {
                console.error("Erro ao salvar o item:", err);
                Swal.fire({icon: 'error', title: 'Erro ao salvar', background: '#111', color: '#fff', showConfirmButton: true});
            });
        }
    });
}

window.atualizarInterfaceItem = function() {
    const tipo = document.getElementById('swal-eq-tipo').value;
    
    document.querySelectorAll('.grp-gerais, .grp-armadura, .grp-arma, .grp-escudo, .grp-quantidade').forEach(el => el.style.display = 'none');

    if (tipo === 'Gerais') {
        document.querySelectorAll('.grp-gerais').forEach(el => el.style.display = 'block');
    } else if (tipo === 'Armaduras') {
        document.querySelectorAll('.grp-armadura').forEach(el => el.style.display = 'block');
    } else if (tipo === 'Escudos') {
        document.querySelectorAll('.grp-escudo').forEach(el => el.style.display = 'block');
    } else if (tipo === 'Armas') {
        document.querySelectorAll('.grp-arma').forEach(el => el.style.display = 'block');
    } else if (tipo === 'Munições') {
        document.querySelectorAll('.grp-quantidade').forEach(el => el.style.display = 'block');
    }

    const selAlcance = document.getElementById('swal-eq-alcance');
    if (selAlcance) {
        const isCustomAlcance = selAlcance.value === 'Outros';
        document.getElementById('input-alcanceArma-perso').style.display = isCustomAlcance ? 'block' : 'none';
        document.getElementById('lbl-alcanceArma-perso').style.display = isCustomAlcance ? 'block' : 'none';
    }

    const selTipoDano = document.getElementById('swal-eq-tipodano');
    if (selTipoDano) {
        const isCustomDano = selTipoDano.value === 'Outros';
        document.getElementById('input-tipoDano-perso').style.display = isCustomDano ? 'block' : 'none';
        document.getElementById('lbl-tipoDano-perso').style.display = isCustomDano ? 'block' : 'none';
    }

    let subTipoSelecionado = "";
    if (tipo === "Gerais") subTipoSelecionado = document.getElementById('swal-eq-catgeral').value;
    else if (tipo === "Armaduras") subTipoSelecionado = document.getElementById('swal-eq-catarmadura').value;
    else if (tipo === "Armas") subTipoSelecionado = document.getElementById('swal-eq-catarma').value;

    const blocosMelhoria = document.querySelectorAll("#swal2-html-container .opcao-melhoria");

    blocosMelhoria.forEach(bloco => {
        const tiposPermitidos = (bloco.dataset.tipos || "").split(",");
        const checkbox = bloco.querySelector(".chk-automacao");
        const tipoComposto = `${tipo}.${subTipoSelecionado}`; 

        const isPermitido = 
            tiposPermitidos.includes("") ||
            tiposPermitidos.includes(tipo) || 
            (subTipoSelecionado && tiposPermitidos.includes(subTipoSelecionado)) ||
            (subTipoSelecionado && tiposPermitidos.includes(tipoComposto));

        if (isPermitido) {
            bloco.style.display = "flex"; 
        } else {
            bloco.style.display = "none"; 
            
            if (checkbox && checkbox.checked) {
                checkbox.checked = false;  
                if(typeof alternarMelhoriaModal === 'function') alternarMelhoriaModal(checkbox);
            }
        }
    });
};

window.toggleDropdownMelhorias = function() {
    const el = document.getElementById('lista-melhorias');
    el.style.display = el.style.display === 'none' ? 'block' : 'none';
};

window.toggleDropdownEncantamentos = function() {
    const el = document.getElementById('lista-encantamentos');
    el.style.display = el.style.display === 'none' ? 'block' : 'none';
};

function adicionarRolagemNaTela(rol) {
    const container = document.getElementById('container-historico-personagem');
    if (!container) return;

    const msgVazia = container.querySelector('p');
    if (msgVazia) msgVazia.remove();

    let horaExibicao = rol.timestamp;
    const html = `
        <div class="rolagem-item">
            <div class="rolagem-box">
                <strong class="personagem-historico">${rol.nome}</strong>
                <p class="detalhe-historico">${rol.detalhes}</p>
            </div>
            <span class="time-historico" style="font-size: 0.75em; color: #888;">${horaExibicao}</span>
        </div>`;
        
    container.insertAdjacentHTML('beforeend', html);
    container.scrollTop = container.scrollHeight;
}

async function registrarRolagemHistorico(nomeRolagem, detalhes) {
    const campId = document.getElementById('hidden-campanha-id')?.value;
    const persoNome = document.getElementById('hidden-perso-nome')?.value || 'Desconhecido';
    const persoId = window.location.pathname.split('/').pop() || document.getElementById('personagem-id')?.value;

    const agora = new Date();
    const dataStr = `${String(agora.getDate()).padStart(2, '0')}/${String(agora.getMonth() + 1).padStart(2, '0')}/${agora.getFullYear()} ${String(agora.getHours()).padStart(2, '0')}:${String(agora.getMinutes()).padStart(2, '0')}:${String(agora.getSeconds()).padStart(2, '0')}`;

    const pacote = {
        nome: nomeRolagem,
        personagem: persoNome,
        detalhes: detalhes,
        timestamp: dataStr
    };

    adicionarRolagemNaTela(pacote);

    const headers = { 'Content-Type': 'application/json' };
    const requests = [];

    if (campId && campId.trim() !== '') {
        requests.push(fetch(`/api/campanha/${campId}/rolagem`, { 
            method: 'POST', headers, body: JSON.stringify(pacote) 
        }).catch(e => console.error("Erro no histórico da campanha:", e)));
    }

    if (persoId && persoId.trim() !== '' && persoId !== 'personagem') {
        requests.push(fetch(`/api/personagem/${persoId}/rolagem`, { 
            method: 'POST', headers, body: JSON.stringify(pacote) 
        }).catch(e => console.error("Erro no histórico do personagem:", e)));
    }

    await Promise.all(requests);
}

window.alternarEquipamento = async function(checkboxEl, nome) {
    const isEquipado = checkboxEl.checked;
    const item = window.inventarioData[nome];
    
    if (!item) return;

    item.equipado = isEquipado;
    
    atualizarDefesaLocal();
    
    const cardEl = checkboxEl.closest('.item-card');
    if(cardEl) {
        cardEl.style.transition = "background 0.3s";
        cardEl.style.backgroundColor = isEquipado ? "#332222" : "#222"; 
    }

    const persoId = document.getElementById('personagem-id')?.value || window.location.pathname.split('/').pop();

    fetch(`/api/personagem/${persoId}/equipar-item`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ nomeItem: nome, equipado: isEquipado })
    })
    .then(async () => {
        const tipoItem = (item.tipo || item.categoria || '').toLowerCase();
        if (['armas', 'arma', 'escudos', 'escudo'].includes(tipoItem)) {
            await recarregarAbaDinamicamente('aba-ataques');
        }
    })
    .catch(err => {
        console.error("Erro ao equipar item:", err);
        checkboxEl.checked = !isEquipado;
        item.equipado = !isEquipado;
        atualizarDefesaLocal();
        Swal.fire({
            title: 'Ops!',
            text: 'Falha ao salvar no servidor. Verifique sua conexão.',
            icon: 'error',
            background: '#111', color: '#fff'
        });
    });
};

function atualizarDefesaLocal() {
    let bonusEquip = 0;
    let penArmadura = 0;

    Object.values(window.inventarioData).forEach(item => {
        if (item.equipado === true || String(item.equipado).toLowerCase() === 'true') {
            bonusEquip += parseInt(item.bonusDefesa) || 0;
            
            let pen = parseInt(item.penalidadeArmadura) || 0;
            if (pen > 0) pen = -pen; 
            penArmadura += pen;
        }
    });

    const elEquipVal = document.getElementById('defesa-equip-val');
    if (elEquipVal) elEquipVal.innerText = bonusEquip;

    const elPenArm = document.getElementById('hidden-pen-armadura');
    if (elPenArm) elPenArm.value = penArmadura;

    if (typeof atualizarDefesaEDeslocamento === 'function') atualizarDefesaEDeslocamento();
    if (typeof atualizarTodasAsPericias === 'function') atualizarTodasAsPericias();
}

window.atualizarCargaMax = async function() {
    const persoId = document.getElementById('personagem-id')?.value || window.location.pathname.split('/').pop();
    
    const elCargaExtra = document.getElementById('inv-carga-extra');
    const cargaExtra = elCargaExtra ? (parseFloat(elCargaExtra.value) || 0) : 0;
    
    const elCargaForca = document.getElementById('hidden-carga-forca');
    const cargaForca = elCargaForca ? (parseFloat(elCargaForca.value) || 0) : 0;
    
    const cargaMaxima = cargaForca + cargaExtra;

    const elCargaMax = document.getElementById('inv-carga-maxima');
    if (elCargaMax) {
        elCargaMax.value = cargaMaxima;
    }

    try {
        await fetch(`/api/personagem/${persoId}/atualizar-status`, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({
                "carga.cargaExtra": cargaExtra,
                "carga.cargaMaxima": cargaMaxima
            })
        });
    } catch (error) {
        console.error("Erro ao atualizar as cargas:", error);
    }
};

window.toggleHistoricoPopup = function() {
    const popup = document.getElementById('popup-historico');
    popup.style.display = (popup.style.display === 'none' || popup.style.display === '') ? 'flex' : 'none';
    
    if (popup.style.display === 'flex') {
        const container = document.getElementById('container-historico-personagem');
        if (container) container.scrollTop = container.scrollHeight;
    }
};

document.addEventListener('click', function(event) {
    const popup = document.getElementById('popup-historico');
    const btn = document.getElementById('btn-historico-rolagens');
    
    if (popup && popup.style.display === 'flex') {
        if (!popup.contains(event.target) && !btn.contains(event.target)) {
            popup.style.display = 'none';
        }
    }
});

function iniciarRadarHistoricoPersonagem() {
    const persoId = window.location.pathname.split('/').pop() || document.getElementById('personagem-id')?.value;
    if (!persoId) return;

    try {
        const bancoLocal = typeof db !== 'undefined' ? db : (typeof firebase !== 'undefined' ? firebase.firestore() : null);

        if (bancoLocal) {
            bancoLocal.collection('personagens').doc(persoId).onSnapshot((doc) => {
                if (!doc.exists) return;
                const data = doc.data();
                
                let historico = data.historico || [];
                
                function getMilissegundos(timestamp) {
                    if (!timestamp) return 0;
                    if (typeof timestamp === 'object') {
                        if (typeof timestamp.toDate === 'function') return timestamp.toDate().getTime();
                        if (timestamp.seconds) return timestamp.seconds * 1000;
                    }
                    if (typeof timestamp === 'string') {
                        const partes = timestamp.split(/[\s/:]+/);
                        if (partes.length >= 5) {
                            return new Date(partes[2], partes[1] - 1, partes[0], partes[3], partes[4], partes[5] || 0).getTime();
                        }
                    }
                    return 0;
                }

                historico.sort((a, b) => getMilissegundos(a.timestamp) - getMilissegundos(b.timestamp));

                const container = document.getElementById('container-historico-personagem');
                if (!container) return;
                
                container.innerHTML = '';
                
                if (historico.length === 0) {
                    container.innerHTML = '<p style="text-align:center; color:#555; font-style:italic; margin-top: 20px;">Nenhuma rolagem registrada.</p>';
                    return;
                }

                historico.forEach(rol => {
                    let horaExibicao = rol.timestamp;
                    
                    if (typeof rol.timestamp === 'object' && rol.timestamp !== null) {
                        let dataObj;
                        if (typeof rol.timestamp.toDate === 'function') dataObj = rol.timestamp.toDate();
                        else if (rol.timestamp.seconds) dataObj = new Date(rol.timestamp.seconds * 1000);
                        
                        if (dataObj) {
                            horaExibicao = `${String(dataObj.getDate()).padStart(2, '0')}/${String(dataObj.getMonth() + 1).padStart(2, '0')}/${dataObj.getFullYear()} ${String(dataObj.getHours()).padStart(2, '0')}:${String(dataObj.getMinutes()).padStart(2, '0')}:${String(dataObj.getSeconds()).padStart(2, '0')}`;
                        }
                    }

                    const html = `
                        <div class="rolagem-item">
                            <div class="rolagem-box">
                                <strong class="personagem-historico">${rol.nome}</strong>
                                <p class="detalhe-historico">${rol.detalhes}</p>
                            </div>
                            <span class="time-historico" style="font-size: 0.75em; color: #888;">${horaExibicao}</span>
                        </div>`;
                    container.insertAdjacentHTML('beforeend', html);
                });
                
                container.scrollTop = container.scrollHeight;
            });
        }
    } catch (e) {
        console.error("Firebase Snapshot inativo no Frontend, utilizando apenas injeção manual:", e);
    }
}

window.resetarHistoricoPersonagem = async function() {
    const result = await Swal.fire({
        title: 'Apagar Histórico?',
        text: "Deseja limpar o histórico de rolagens desta ficha?",
        icon: 'warning',
        background: '#111',
        color: '#fff',
        showCancelButton: true,
        confirmButtonText: 'Sim, limpar!',
        cancelButtonText: 'Cancelar',
        confirmButtonColor: '#890000',
        cancelButtonColor: '#333',
        customClass: { popup: 'popup-borda-vermelha' }
    });

    if (result.isConfirmed) {
        const persoId = window.location.pathname.split('/').pop() || document.getElementById('personagem-id')?.value;
        try {
            await fetch(`/api/personagem/${persoId}/limpar-historico`, {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' }
            });

            const container = document.getElementById('container-historico-personagem');
            if (container) {
                container.innerHTML = '<p style="text-align:center; color:#555; font-style:italic; margin-top: 20px;">Nenhuma rolagem registrada.</p>';
            }

        } catch (e) {
            console.error("Erro ao apagar histórico:", e);
        }
    }
};

document.addEventListener('DOMContentLoaded', () => {
    iniciarRadarHistoricoPersonagem();
});

window.alternarMelhoriaModal = function(checkbox) {
    let regrasAutomacao;
    try {
        regrasAutomacao = JSON.parse(checkbox.dataset.automa);
    } catch (e) {
        return;
    }

    if (!Array.isArray(regrasAutomacao)) {
        regrasAutomacao = [regrasAutomacao];
    }

    const mapCamposModal = {
        'dano': 'swal-eq-dano',
        'margemAmeaca': 'swal-eq-margem',
        'multiplicador': 'swal-eq-mult',
        'bonusDefesa': 'swal-eq-bonusdef',
        'penalidadeArmadura': 'swal-eq-penarmadura',
        'bonus': 'swal-eq-bonusatk',
        'espaco': 'swal-eq-espacos',
        'tipoDano': 'swal-eq-tipodano',
        'alcance': 'swal-eq-alcance',
        'danoSecundario': 'swal-eq-danosec'
    };

    regrasAutomacao.forEach(regra => {
        const idBase = regra.campo;
        const idCampoAlvo = mapCamposModal[idBase] || idBase; 
        const operacao = regra.operacao;      
        const valorAutomacao = regra.valor; 

        const campoAlvo = document.getElementById(idCampoAlvo);
        if (!campoAlvo) return;

        if (operacao === 'soma' || operacao === 'subtracao') {
            let valorAtual = parseFloat(campoAlvo.value) || 0;
            let numAutomacao = parseFloat(valorAutomacao);

            if (!isNaN(numAutomacao)) {
                if (checkbox.checked) {
                    if (operacao === 'subtracao') {
                        campoAlvo.value = valorAtual - numAutomacao; 
                    } else if (operacao === 'soma') {
                        campoAlvo.value = valorAtual + numAutomacao;
                    }
                } else {
                    if (operacao === 'subtracao') {
                        campoAlvo.value = valorAtual + numAutomacao; 
                    } else if (operacao === 'soma') {
                        campoAlvo.value = valorAtual - numAutomacao;
                    }
                }
            }
        } 
        
        else if (operacao === 'concatenacao') {
            let valorAtual = campoAlvo.value.trim();
            let textoAdicionar = `+ ${valorAutomacao}`;

            if (checkbox.checked) {
                if (valorAtual === "") {
                    campoAlvo.value = textoAdicionar;
                } else {
                    campoAlvo.value = `${valorAtual} ${textoAdicionar}`;
                }
            } 
            else {
                let regexRemocao = new RegExp(`\\s*\\+\\s*${valorAutomacao}$`);
                if (regexRemocao.test(valorAtual)) {
                    campoAlvo.value = valorAtual.replace(regexRemocao, '').trim();
                } else {
                    campoAlvo.value = valorAtual.replace(`+${valorAutomacao}`, '').trim();
                }
            }
        }

        else if (operacao === 'avanca_select') {
            if (campoAlvo.tagName === 'SELECT') {
                let degraus = parseInt(valorAutomacao) || 1;
                let indiceAtual = campoAlvo.selectedIndex;

                if (checkbox.checked) {
                    let novoIndice = indiceAtual + degraus;
                    let maxIndice = campoAlvo.options.length - 1; 
                    if (novoIndice > maxIndice) novoIndice = maxIndice;
                    campoAlvo.selectedIndex = novoIndice;
                } 
                else {
                    let novoIndice = indiceAtual - degraus;
                    if (novoIndice < 0) novoIndice = 0;
                    campoAlvo.selectedIndex = novoIndice;
                }

                campoAlvo.dispatchEvent(new Event('change'));
            }
        }

        else if (operacao === 'mudar_valor') {
            if (checkbox.checked) {
                campoAlvo.dataset.valorAnterior = campoAlvo.value;
                campoAlvo.value = valorAutomacao;
            } 
            else {
                if (campoAlvo.dataset.valorAnterior !== undefined) {
                    campoAlvo.value = campoAlvo.dataset.valorAnterior;
                    delete campoAlvo.dataset.valorAnterior;
                }
            }
            campoAlvo.dispatchEvent(new Event('change'));
        }
    });
};

window.toggleDropdownMelhoriasModal = function() {
    const conteudo = document.getElementById("lista-melhorias");
    const icone = document.querySelector(".seta-melhorias");
    
    if (conteudo.style.display === "none") {
        conteudo.style.display = "block"; 
        icone.classList.remove("fa-chevron-down");
        icone.classList.add("fa-chevron-up");
    } else {
        conteudo.style.display = "none";
        icone.classList.remove("fa-chevron-up");
        icone.classList.add("fa-chevron-down");
    }
};

window.toggleDropdownEncantamentosModal = function() {
    const conteudo = document.getElementById("lista-encantamentos");
    const icone = document.querySelector(".seta-encantamentos");
    
    if (conteudo.style.display === "none") {
        conteudo.style.display = "block";
        icone.classList.remove("fa-chevron-down");
        icone.classList.add("fa-chevron-up");
    } else {
        conteudo.style.display = "none";
        icone.classList.remove("fa-chevron-up");
        icone.classList.add("fa-chevron-down");
    }
};

window.toggleSubMenuAdd = function(event, menuId) {
    event.stopPropagation();
    document.querySelectorAll('.dropdown-add-menu').forEach(m => {
        if (m.id !== menuId) m.style.display = 'none';
    });
    const menu = document.getElementById(menuId);
    menu.style.display = menu.style.display === 'none' ? 'flex' : 'none';
};

document.addEventListener('click', () => {
    document.querySelectorAll('.dropdown-add-menu').forEach(m => m.style.display = 'none');
});

window.adicionarDoLivro = function() {
    Swal.fire({
        title: 'Em desenvolvimento',
        text: 'A integração direta com os itens do livro oficial está sendo trabalhada!',
        icon: 'info',
        background: '#111',
        color: '#fff',
        confirmButtonColor: '#890000',
        customClass: { popup: 'popup-borda-vermelha' }
    });
};

window.abrirModalHomebrews = function(tipo, fonte) {
    if (fonte === 'campanha') {
        const campId = document.getElementById('hidden-campanha-id')?.value;
        if (!campId || campId.trim() === '') {
            Swal.fire({
                title: 'Aviso',
                text: 'Esse personagem não está em uma campanha.',
                icon: 'warning',
                background: '#111',
                color: '#fff',
                confirmButtonColor: '#890000',
                customClass: { popup: 'popup-borda-vermelha' }
            });
            return;
        }
    }

    const divId = `hb-${tipo.toLowerCase()}-${fonte}`;
    const containerOrigem = document.getElementById(divId);
    
    const htmlConteudo = containerOrigem 
        ? containerOrigem.innerHTML 
        : '<p style="text-align:center; color:#888;">Erro ao carregar lista.</p>';

    const tituloModal = fonte === 'campanha' 
        ? `Homebrews da Campanha (${tipo}s)` 
        : `Suas Homebrews (${tipo}s)`;

    Swal.fire({
        title: tituloModal,
        html: `<div style="text-align: left; max-height: 65vh; overflow-y: auto; padding-right: 5px;">${htmlConteudo}</div>`,
        width: '800px',
        background: '#111',
        color: '#fff',
        showConfirmButton: false,
        showCloseButton: true,
        customClass: { popup: 'popup-borda-vermelha' }
    });
};

window.toggleCardHbModal = function(headerElement) {
    const card = headerElement.closest('.hb-card');
    const content = card.querySelector('.hb-card-content');
    const icon = headerElement.querySelector('.toggle-icon');

    if (content.style.display === 'none' || content.style.display === '') {
        content.style.display = 'block';
        icon.style.transform = 'rotate(180deg)';
    } else {
        content.style.display = 'none';
        icon.style.transform = 'rotate(0deg)';
    }
};

window.adicionarHomebrewNaFicha = async function(idHomebrew, fonte) {
    const lista = fonte === 'usuario' ? window.hbsUsuarioGlobais : window.hbsCampanhaGlobais;
    
    const hb = lista.find(item => item.id_doc === idHomebrew);

    if (!hb) {
        Swal.fire({
            title: 'Erro',
            text: 'Não foi possível localizar os dados desta Homebrew.',
            icon: 'error',
            background: '#111', color: '#fff'
        });
        return;
    }

    const persoId = document.getElementById('personagem-id')?.value || window.location.pathname.split('/').pop();
    let atualizacoes = {};

    try {
        Swal.close();

        if (hb.tipo === 'Magia') {
            atualizacoes[`magia.${hb.nome}`] = hb; 
            
            await fetch(`/personagem/${persoId}/atualizar-multiplos`, {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ campos: atualizacoes })
            });
            await recarregarAbaDinamicamente('aba-magias');
        } 
        else if (hb.tipo === 'Habilidade') {
            atualizacoes[`habilidades.${hb.nome}`] = {
                descricao: hb.descricao || '',
                tag: hb.tag || 'Outros'
            };
            
            await fetch(`/personagem/${persoId}/atualizar-multiplos`, {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ campos: atualizacoes })
            });
            await recarregarAbaDinamicamente('aba-habilidades');
        } 
        else if (hb.tipo === 'Item') {
            let tipoInventario = hb.categoria || 'Gerais';
            
            let categoriaSub = hb.categoria; 
            if (tipoInventario === 'Armas') categoriaSub = hb.categoriaArma || 'Arma Simples';
            if (tipoInventario === 'Armaduras') categoriaSub = hb.categoriaArmadura || 'Armadura Leve';
            if (tipoInventario === 'Gerais') categoriaSub = hb.categoriaGeral || 'Equipamentos de Aventura';

            let payload = {
                isEdit: false,
                idAntigo: null,
                nomeAntigo: '',
                tipoAntigo: '',
                novoItem: {
                    nome: hb.nome,
                    dados: { 
                        ...hb, 
                        tipo: tipoInventario,    
                        categoria: categoriaSub,
                        id: Date.now().toString(), 
                        equipado: false 
                    }
                }
            };
            
            await fetch(`/api/personagem/${persoId}/salvar-equipamento`, {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify(payload)
            });
            
            await recarregarAbaDinamicamente('aba-inventario');
            
            if (['Armas', 'Escudos'].includes(tipoInventario)) {
                await recarregarAbaDinamicamente('aba-ataques');
            }
        }

        Swal.fire({
            title: 'Adicionado!',
            text: `${hb.nome} foi enviado para a sua ficha.`,
            icon: 'success',
            background: '#111',
            color: '#fff',
            confirmButtonColor: '#890000',
            timer: 2000,
            showConfirmButton: false,
            customClass: { popup: 'popup-borda-vermelha' }
        });

    } catch (error) {
        console.error("Erro ao adicionar homebrew:", error);
        Swal.fire({
            title: 'Erro',
            text: 'Houve um problema de conexão ao salvar na ficha.',
            icon: 'error',
            background: '#111', color: '#fff',
            customClass: { popup: 'popup-borda-vermelha' }
        });
    }
};

window.copiarLinkPersonagem = function() {
    const link = window.location.href.split('?')[0]; 
    
    navigator.clipboard.writeText(link).then(() => {
        Swal.fire({
            toast: true, position: 'top-end', icon: 'success', 
            title: 'Link do personagem copiado!', showConfirmButton: false, timer: 2500,
            background: '#111', color: '#fff'
        });
    });
};

window.abrirConfiguracoesPersonagem = async function(persId, visibilidadeAtual = 'privado', edicaoAtual = 'somente_eu') {
    const visToUse = window.visibilidadeAtual !== undefined ? window.visibilidadeAtual : visibilidadeAtual;
    const edicaoToUse = window.permissaoEdicaoAtual !== undefined ? window.permissaoEdicaoAtual : edicaoAtual;

    const { value: formValues } = await Swal.fire({
        title: 'Configurações do Personagem',
        background: '#111',
        color: '#fff',
        html: `
            <div style="text-align: left; margin-bottom: 20px; font-family: sans-serif;">
                <label for="swal-visibilidade" style="display: block; margin-bottom: 8px; font-weight: bold; font-size: 14px;">Visibilidade da Ficha:</label>
                <select id="swal-visibilidade" style="width: 100%; padding: 10px; background: #222; color: #fff; border: 1px solid #444; border-radius: 4px; outline: none;">
                    <option value="privado" ${visToUse === 'privado' ? 'selected' : ''}>Privado</option>
                    <option value="mestre" ${visToUse === 'mestre' ? 'selected' : ''}>Mestre</option>
                    <option value="publico" ${visToUse === 'publico' ? 'selected' : ''}>Público</option>
                </select>
            </div>

            <div style="text-align: left; font-family: sans-serif;">
                <label for="swal-edicao" style="display: block; margin-bottom: 8px; font-weight: bold; font-size: 14px;">Permissão de Edição:</label>
                <select id="swal-edicao" style="width: 100%; padding: 10px; background: #222; color: #fff; border: 1px solid #444; border-radius: 4px; outline: none;">
                    <option value="somente_eu" ${edicaoToUse === 'somente_eu' ? 'selected' : ''}>Somente eu</option>
                    <option value="mestre" ${edicaoToUse === 'mestre' ? 'selected' : ''}>Mestre</option>
                    <option value="qualquer_um" ${edicaoToUse === 'qualquer_um' ? 'selected' : ''}>Qualquer um</option>
                </select>
            </div>
        `,
        focusConfirm: false,
        showCancelButton: true,
        confirmButtonColor: '#890000',
        cancelButtonColor: '#333',
        confirmButtonText: 'Salvar Alterações',
        cancelButtonText: 'Cancelar',
        customClass: { popup: 'popup-borda-vermelha' },
        preConfirm: () => {
            return {
                visibilidade: document.getElementById('swal-visibilidade').value,
                permissaoEdicao: document.getElementById('swal-edicao').value
            }
        }
    });

    if (formValues) {
        try {
            const response = await fetch(`/api/personagem/${persId}/atualizar-status`, { 
                method: 'POST', 
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify(formValues),
            });

            if (response.ok) {
                Swal.fire({
                    toast: true, position: 'top-end', icon: 'success', 
                    title: 'Configurações salvas!', showConfirmButton: false, timer: 2500,
                    background: '#111', color: '#fff'
                });
                window.visibilidadeAtual = formValues.visibilidade;
                window.permissaoEdicaoAtual = formValues.permissaoEdicao;
            } else {
                throw new Error('Falha no servidor');
            }
        } catch (error) {
            console.error('Erro ao salvar configurações:', error);
            Swal.fire({
                title: 'Erro', 
                text: 'Não foi possível salvar as configurações.', 
                icon: 'error',
                background: '#111', 
                color: '#fff'
            });
        }
    }
};