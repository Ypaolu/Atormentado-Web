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

    if (campId && campId.trim() !== '') {
        const agora = new Date();
        const dataStr = `${String(agora.getDate()).padStart(2, '0')}/${String(agora.getMonth() + 1).padStart(2, '0')}/${agora.getFullYear()} ${String(agora.getHours()).padStart(2, '0')}:${String(agora.getMinutes()).padStart(2, '0')}:${String(agora.getSeconds()).padStart(2, '0')}`;
        
        const pacote = {
            nome: `Teste de ${nomeExibicao}`,
            personagem: persoNome,
            detalhes: `${detalheText}`,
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

    if (campId && campId.trim() !== '') {
        const agora = new Date();
        const dataStr = `${String(agora.getDate()).padStart(2, '0')}/${String(agora.getMonth() + 1).padStart(2, '0')}/${agora.getFullYear()} ${String(agora.getHours()).padStart(2, '0')}:${String(agora.getMinutes()).padStart(2, '0')}:${String(agora.getSeconds()).padStart(2, '0')}`;
        
        const pacote = {
            nome: `Teste de ${nomePericia}`,
            personagem: persoNome,
            detalhes: `${d20} ${sinal} ${totalReal} = ${resultado}`,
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

document.addEventListener('DOMContentLoaded', function() {
    const listaHabilidades = document.getElementById('lista-habilidades-sortable');
    
    if (listaHabilidades) {
        new Sortable(listaHabilidades, {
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
});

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

window.rolarAtaqueCompleto = async function(nomeAtaque, pericia, bonusAtkStr, danoBase, danoSecundario, atributoRef, margemAmeacaStr, multiplicadorStr) {
    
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

    let d20 = Math.floor(Math.random() * 20) + 1;
    let totalAcerto = d20 + bonusPericia + bonusItem;
    
    let margem = parseInt(margemAmeacaStr) || 20;
    let isCrit = d20 >= margem;
    let isFumble = d20 === 1;

    let mult = parseInt(multiplicadorStr.replace(/\D/g, '')) || 2;
    let expressaoDano = danoBase;
    
    if (isCrit) {
        expressaoDano = Array(mult).fill(danoBase).join(' + ');
    }
    
    if (danoSecundario && danoSecundario.trim() !== '' && danoSecundario.trim() !== '-') {
        expressaoDano += ' + ' + danoSecundario;
    }
    
    if (bonusAtributoDano !== 0) {
        expressaoDano += (bonusAtributoDano > 0 ? ' + ' : ' ') + bonusAtributoDano;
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
            textoVisual = textoVisual.replace(original, `<span style="color:#aaa;">${soma}</span>`);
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

    let corAcerto = '#fff';
    let tituloCrit = '';
    
    if (isCrit) {
        corAcerto = '#2bff00';
    } else if (isFumble) {
        corAcerto = '#ff4d4d';
    }

    let htmlAcerto = `
        <div style="font-size: 1.2rem; color: #ccc;">Teste de Ataque: <strong style="font-size: 1.5rem; color: ${corAcerto};">${totalAcerto}</strong></div>
        <div style="font-size: 0.85rem; color: #888; margin-bottom: 15px;">${d20} + ${bonusPericia} + ${bonusItem}</div>
        
        <hr style="border: 1px dashed #333; margin: 10px 0;">
        
        <div style="font-size: 1.2rem; color: #ccc;">Dano: <strong style="font-size: 1.5rem;">${resultDano.total}</strong></div>
        <div style="font-size: 0.85rem; color: #888;">${resultDano.texto}</div>
    `;

    Swal.fire({
        title: nomeAtaque,
        html: htmlAcerto,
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
    
    if (campId && campId.trim() !== '') {
        const agora = new Date();
        const dataStr = `${String(agora.getDate()).padStart(2, '0')}/${String(agora.getMonth() + 1).padStart(2, '0')}/${agora.getFullYear()} ${String(agora.getHours()).padStart(2, '0')}:${String(agora.getMinutes()).padStart(2, '0')}:${String(agora.getSeconds()).padStart(2, '0')}`;
        
        let textoDanoChat = resultDano.texto.replace(/<[^>]*>?/gm, '');

        const pacote = {
            nome: `${nomeAtaque}`,
            personagem: persoNome,
            detalhes: `Teste: ${d20} + ${bonusPericia} + ${bonusItem} = ${totalAcerto} | Dano: ${textoDanoChat} = ${resultDano.total}`,
            timestamp: dataStr
        };

        try {
            await fetch(`/api/campanha/${campId}/rolagem`, {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify(pacote)
            });
        } catch (error) {
            console.error("Erro ao registrar ataque:", error);
        }
    }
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

    if (campId && campId.trim() !== '') {
        const agora = new Date();
        const dataStr = `${String(agora.getDate()).padStart(2, '0')}/${String(agora.getMonth() + 1).padStart(2, '0')}/${agora.getFullYear()} ${String(agora.getHours()).padStart(2, '0')}:${String(agora.getMinutes()).padStart(2, '0')}:${String(agora.getSeconds()).padStart(2, '0')}`;
        
        const pacote = {
            nome: nomeRolagem,
            personagem: persoNome,   
            detalhes: `${expressao}: ${resultado.textoFinal}`,
            timestamp: dataStr
        };

        try {
            await fetch(`/api/campanha/${campId}/rolagem`, {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify(pacote)
            });
        } catch (error) {
            console.error("Erro ao registrar rolagem personalizada no histórico:", error);
        }
    }
}

const swalInputDarkStyle = "width: 100%; margin: 5px 0 0 0; box-sizing: border-box; background-color: #222; border: 1px solid #444; color: #fff; border-radius: 4px; padding: 10px; font-family: inherit;";
const inputStyle = "width: 100%; margin: 5px 0 0 0; box-sizing: border-box; background-color: #222; border: 1px solid #444; color: #fff; border-radius: 4px; padding: 8px; font-family: inherit;";

function criarHabilidade() {
    const posicoesHabs = Array.from(document.querySelectorAll('#lista-habilidades-sortable .habilidade-card'))
                              .map(c => parseInt(c.dataset.posicao) || 0);
    const novaPosicao = posicoesHabs.length > 0 ? Math.max(...posicoesHabs) + 1 : 0;
    
    abrirModalHabilidade(false, '', '', '', novaPosicao);
}

function editarHabilidade(nomeAtual, tagAtual, descAtual) {
    const card = document.querySelector(`.habilidade-card[data-nome-hab="${nomeAtual}"]`);
    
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
                Swal.fire({icon: 'success', title: 'Salvo!', background: '#111', color: '#fff', showConfirmButton: false, timer: 1500})
                .then(() => location.reload()); 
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
                Swal.fire({icon: 'success', title: 'Excluída!', background: '#111', color: '#fff', showConfirmButton: false, timer: 1500})
                .then(() => location.reload());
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
    abrirModalAtaque(false, '', '', '', 20, 2, 0, '-', '-', 'Corpo a Corpo', 'Luta', 'Força');
}

function editarAtaque(nome, dano, danoSec, margem, mult, bonus, tipo, alcance, proposito, pericia, somaAttr) {
    abrirModalAtaque(true, nome, dano, danoSec, margem, mult, bonus, tipo, alcance, proposito, pericia, somaAttr);
}

function abrirModalAtaque(isEdit, nomeAtual, danoAtual, danoSecAtual, margemAtual, multAtual, bonusAtual, tipoAtual, alcanceAtual, propositoAtual, periciaAtual, somaAttrAtual) {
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

    Swal.fire({
        title: isEdit ? 'Editar Ataque Extra' : 'Novo Ataque Extra',
        width: '650px',
        html: `
            <div style="display: grid; grid-template-columns: 1fr 1fr; gap: 15px; text-align: left; font-size: 0.85rem;">
                <div style="grid-column: span 2;">
                    <label style="color: #aaa; text-transform: uppercase;">Nome</label>
                    <input id="swal-atk-nome" value="${nomeAtual}" style="${inputStyle}" ${isEdit ? 'readonly title="O nome do ataque não pode ser alterado após ser criado"' : ''}>
                </div>
                <div>
                    <label style="color: #aaa; text-transform: uppercase;">Propósito</label>
                    ${selectPropositoHTML}
                </div>
                <div>
                    <label style="color: #aaa; text-transform: uppercase;">Bônus no Teste de Ataque</label>
                    <input id="swal-atk-bonus" type="number" value="${bonusAtual}" style="${inputStyle}">
                </div>
                <div>
                    <label style="color: #aaa; text-transform: uppercase;">Dano (Multiplicável)</label>
                    <input id="swal-atk-dano" value="${danoAtual}" style="${inputStyle}">
                </div>
                <div>
                    <label style="color: #aaa; text-transform: uppercase;">Dano Secundário (Não Multiplicável)</label>
                    <input id="swal-atk-danosec" value="${danoSecAtual}" style="${inputStyle}">
                </div>
                <div>
                    <label style="color: #aaa; text-transform: uppercase;">Margem de Ameaça</label>
                    <input id="swal-atk-margem" type="number" value="${margemAtual}" style="${inputStyle}">
                </div>
                <div>
                    <label style="color: #aaa; text-transform: uppercase;">Multiplicador</label>
                    <input id="swal-atk-mult" value="${multAtual}" style="${inputStyle}">
                </div>
                <div>
                    <label style="color: #aaa; text-transform: uppercase;">Tipo de Dano</label>
                    <input id="swal-atk-tipo" value="${tipoAtual}" style="${inputStyle}">
                </div>
                <div>
                    <label style="color: #aaa; text-transform: uppercase;">Alcance</label>
                    ${selectAlcanceHTML}
                </div>
                <div id="container-atk-alcance-perso" style="display: ${alcancePerso ? 'block' : 'none'}; grid-column: span 2;">
                    <label style="color: #aaa; text-transform: uppercase;">Alcance Personalizado</label>
                    <input id="swal-atk-alcance-perso" value="${alcancePerso ? alcanceAtual : ''}" placeholder="Ex: 15m" style="${inputStyle}">
                </div>
                <div>
                    <label style="color: #aaa; text-transform: uppercase;">Soma Atributo</label>
                    <select id="swal-atk-attr" style="${inputStyle}">
                        ${opcoesAtributo}
                    </select>
                </div>
                <div>
                    <label style="color: #aaa; text-transform: uppercase;">Perícia Utilizada</label>
                    <select id="swal-atk-pericia" style="${inputStyle}">
                        ${opcoesPericia}
                    </select>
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
                Swal.fire({icon: 'success', title: 'Salvo!', background: '#111', color: '#fff', showConfirmButton: false, timer: 1500})
                .then(() => location.reload());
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
                Swal.fire({icon: 'success', title: 'Excluído!', background: '#111', color: '#fff', showConfirmButton: false, timer: 1500})
                .then(() => location.reload());
            });
        }
    });
}