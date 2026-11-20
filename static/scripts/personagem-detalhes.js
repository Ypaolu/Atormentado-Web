const inputStyle = "width: 100%; margin: 5px 0 0 0; box-sizing: border-box; background-color: #222; border: 1px solid #444; color: #fff; border-radius: 4px; padding: 8px; font-family: inherit;";
const labelStyle = "color: #aaa; text-transform: uppercase; font-size: 0.8rem;";
const swalInputDarkStyle = "width: 100%; margin: 5px 0 0 0; box-sizing: border-box; background-color: #222; border: 1px solid #444; color: #fff; border-radius: 4px; padding: 10px; font-family: inherit;";
const mapOptions = (arr, valAtual) => arr.map(c => {
    const isSelected = String(valAtual || '').toLowerCase() === String(c).toLowerCase();
    return `<option value="${c}" ${isSelected ? 'selected' : ''}>${c}</option>`;
}).join('');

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
        const conAntiga = parseInt(document.getElementById('span-attr-constituicao').textContent) || 0;
        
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

        const dadosParaSalvar = { ...atributosAtualizados };

        const difCon = atributosAtualizados["atributos.constituição"] - conAntiga;
        if (difCon !== 0) {
            const nivelClasse = parseInt(document.getElementById('texto-nivel-estatico').innerText) || 1;
            const novaVidaMax = Math.max(1, lerMaximo('vida') + difCon * nivelClasse);

            const v = aplicarNovoMaximo('vida', novaVidaMax);
            dadosParaSalvar.vida = v.max;
            dadosParaSalvar.vidaAtual = v.atual;
            recalcularBarrasVisuais();
        }

        const persoId = window.location.pathname.split('/').pop();
        try {
            await fetch(`/api/personagem/${persoId}/atualizar-status`, {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify(dadosParaSalvar)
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
    await sortearRT();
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

window.abrirModalDivindade = async function() {
    if (!window.podeEditar) return;

    const deusAtual = document.getElementById('input-divindade').value || 'Nenhum';
    const hbDivindades = usaHomebrewAgora() ? Object.keys(coletarHomebrewsPorTipo('Divindade')) : [];
    const nomesDeuses = [
        'Nenhum',
        ...Object.keys(window.deusesRPG || {}),
        ...hbDivindades.filter(n => !(window.deusesRPG || {})[n])
    ];
    if (!nomesDeuses.includes(deusAtual)) nomesDeuses.push(deusAtual);

    const result = await Swal.fire({
        title: 'Divindade',
        html: `
            <div style="text-align: left;">
                <select id="swal-deus-select" style="${swalInputDarkStyle}">
                    ${mapOptions(nomesDeuses, deusAtual)}
                </select>
            </div>
        `,
        background: '#111',
        color: '#fff',
        allowOutsideClick: false,
        showCancelButton: true,
        confirmButtonText: 'Salvar',
        cancelButtonText: 'Cancelar',
        confirmButtonColor: '#890000',
        cancelButtonColor: '#444',
        customClass: { popup: 'popup-borda-vermelha' },
        preConfirm: () => document.getElementById('swal-deus-select').value
    });

    if (!result.isConfirmed) return;

    const deusSelecionado = result.value;
    const campos = { deus: deusSelecionado === 'Nenhum' ? null : deusSelecionado };

    const obrigacao = deusSelecionado === 'Nenhum' ? '' : obterObrigacaoDoDeus(deusSelecionado);
    const chaveObrigacao = cam('habilidades', 'Obrigações e Restrições');

    if (obrigacao.trim()) {
        const jaTemHtml = /<[a-z][\s\S]*>/i.test(obrigacao);
        campos[chaveObrigacao] = {
            descricao: jaTemHtml ? obrigacao : `<p>${obrigacao.replace(/\n/g, '<br>')}</p>`,
            tag: deusSelecionado
        };
    } else {
        campos[chaveObrigacao] = null;
    }

    try {
        await salvarCamposPersonagem(campos);
        document.getElementById('texto-divindade').innerText = deusSelecionado === 'Nenhum' ? 'Nenhuma' : deusSelecionado;
        document.getElementById('input-divindade').value = deusSelecionado === 'Nenhum' ? '' : deusSelecionado;
        await recarregarAbaDinamicamente('aba-habilidades');
    } catch (err) {
        console.error('Erro ao salvar divindade:', err);
        Swal.fire({ icon: 'error', title: 'Erro ao salvar', background: '#111', color: '#fff', customClass: { popup: 'popup-borda-vermelha' } });
    }
};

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
    await sortearRT();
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

function coletarHomebrewsPorTipo(tipo) {
    const mapa = {};
    (window.hbsUsuarioGlobais || []).forEach(h => {
        if (h && h.tipo === tipo && h.nome) mapa[h.nome] = h;
    });
    (window.hbsCampanhaGlobais || []).forEach(h => {
        if (h && h.tipo === tipo && h.nome && (h.visivel === true || h.visivel === 'true')) mapa[h.nome] = h;
    });
    return mapa;
}

function usaHomebrewAgora() {
    return window.classeHomebrewAtual === true || window.usaHomebrewAtual === true;
}

function ganhoVidaPorNivelEfetivo(vidaPorNivel, con) {
    return Math.max(1, vidaPorNivel + con);
}

function obterGanhoClasse(nomeClasse, { mc = null, principal = false } = {}) {
    const n = v => parseInt(v) || 0;

    if (principal && window.classeHomebrewAtual === true) {
        return { vpn: n(window.vidaPorNivelBaseAtual), mpn: n(window.manaPorNivelBaseAtual) };
    }
    const rpg = (window.classesRPG || {})[nomeClasse];
    if (rpg) return { vpn: n(rpg.vidaPorNivel), mpn: n(rpg.mpPorNivel) };

    if (mc && mc.homebrew === true) return { vpn: n(mc.vidaPorNivel), mpn: n(mc.mpPorNivel) };

    const hb = coletarHomebrewsPorTipo('Classe')[nomeClasse];
    if (hb) return { vpn: n(hb.vidaNivel), mpn: n(hb.mana) };

    return null;
}

function marcarHomebrewNaMulticlasse(mc, hbClasses) {
    if ((window.classesRPG || {})[mc.classe] || mc.homebrew === true) return;
    const hb = hbClasses[mc.classe];
    if (hb) {
        mc.homebrew = true;
        mc.vidaPorNivel = parseInt(hb.vidaNivel) || 0;
        mc.mpPorNivel = parseInt(hb.mana) || 0;
    }
}

function obterObrigacaoDoDeus(nome) {
    const livro = (window.deusesRPG || {})[nome];
    if (livro) return String(livro['Obrigações e Restrições'] || '');
    const hb = coletarHomebrewsPorTipo('Divindade')[nome];
    return hb ? String(hb.obrigacoes || '') : '';
}

const SEP_CAMINHO = '\u001f';
const cam = (...partes) => partes.join(SEP_CAMINHO);

const GAVETAS_CFG = {
    habilidades: { campo: 'habilidades', abaId: 'aba-habilidades', listaId: 'lista-habilidades-sortable', buscaId: 'buscaHabilidades', plural: 'habilidades' },
    magias:      { campo: 'magia',        abaId: 'aba-magias',       listaId: 'lista-magias-sortable',       buscaId: 'buscaMagias',       plural: 'magias' }
};

window._gavetasAbertas = { habilidades: new Set(), magias: new Set() };

const caminhoItem = (tipo, nome, campo) =>
    campo ? cam(GAVETAS_CFG[tipo].campo, nome, campo) : cam(GAVETAS_CFG[tipo].campo, nome);
const caminhoGaveta = (tipo, nome, campo) =>
    campo ? cam(GAVETAS_CFG[tipo].campo, '_gavetas', nome, campo) : cam(GAVETAS_CFG[tipo].campo, '_gavetas', nome);

function corHexParaInt(hex) { return 0xFF000000 + parseInt(hex.replace('#', ''), 16); }

async function salvarCamposPersonagem(campos) {
    const persoId = document.getElementById('personagem-id')?.value || window.location.pathname.split('/').pop();
    const res = await fetch(`/personagem/${persoId}/atualizar-multiplos`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ campos })
    });
    if (!res.ok) throw new Error('Falha ao salvar');
}

function tipoDaLista(el) {
    const lista = el.closest('.lista-gavetas');
    return (lista && lista.dataset.tipo) || 'habilidades';
}
function listaGav(tipo) { return document.getElementById(GAVETAS_CFG[tipo].listaId); }
function cardsRaiz(tipo) { return Array.from(listaGav(tipo)?.querySelectorAll(':scope > .habilidade-card') || []); }
function gavetasDom(tipo) { return Array.from(listaGav(tipo)?.querySelectorAll(':scope > .gaveta-card') || []); }
function gavetaExiste(tipo, nome) { return gavetasDom(tipo).some(g => g.dataset.gaveta === nome); }

window.toggleGaveta = function(header) {
    const card = header.closest('.gaveta-card');
    const tipo = tipoDaLista(card);
    const conteudo = card.querySelector('.gaveta-conteudo');
    const seta = header.querySelector('.seta-expandir');
    const nome = card.dataset.gaveta;
    const abrir = conteudo.style.display === 'none' || conteudo.style.display === '';

    conteudo.style.display = abrir ? 'block' : 'none';
    seta.style.transform = abrir ? 'rotate(180deg)' : 'rotate(0deg)';
    if (abrir) _gavetasAbertas[tipo].add(nome); else _gavetasAbertas[tipo].delete(nome);
};

function restaurarGavetasAbertas(tipo) {
    if (!tipo) { Object.keys(GAVETAS_CFG).forEach(restaurarGavetasAbertas); return; }
    gavetasDom(tipo).forEach(card => {
        if (_gavetasAbertas[tipo].has(card.dataset.gaveta)) {
            card.querySelector('.gaveta-conteudo').style.display = 'block';
            card.querySelector('.gaveta-header .seta-expandir').style.transform = 'rotate(180deg)';
        }
    });
}
document.addEventListener('DOMContentLoaded', () => restaurarGavetasAbertas());

async function abrirModalGaveta({ titulo, nomeInicial = '', corInicial = null }) {
    const corAtual = (corInicial || '#890000').toLowerCase();

    const result = await Swal.fire({
        title: titulo,
        html: `
            <div style="text-align: left; margin-bottom: 15px;">
                <label style="${labelStyle}">Nome da gaveta</label>
                <input id="swal-gav-nome" value="${nomeInicial.replace(/"/g, '&quot;')}" style="${swalInputDarkStyle}" placeholder="Ex: Magias de Fogo">
            </div>
            <div style="text-align: left;">
                <label style="${labelStyle}">Cor da gaveta</label>
                <input type="color" id="swal-gav-cor" value="${corAtual}"
                       style="display: block; width: 100%; height: 40px; margin-top: 5px; padding: 2px; background: #222; border: 1px solid #444; border-radius: 4px; cursor: pointer;">
            </div>
        `,
        background: '#111',
        color: '#fff',
        allowOutsideClick: false,
        showCancelButton: true,
        confirmButtonText: 'Salvar',
        cancelButtonText: 'Cancelar',
        confirmButtonColor: '#890000',
        cancelButtonColor: '#444',
        customClass: { popup: 'popup-borda-vermelha' },
        preConfirm: () => {
            const nome = document.getElementById('swal-gav-nome').value.trim();
            if (!nome) { Swal.showValidationMessage('O nome da gaveta é obrigatório!'); return false; }
            const cor = document.getElementById('swal-gav-cor').value;
            return { nome, cor };
        }
    });

    return result.isConfirmed ? result.value : null;
}

function erroGaveta(err) {
    console.error(err);
    Swal.fire({ icon: 'error', title: 'Erro ao salvar', background: '#111', color: '#fff', customClass: { popup: 'popup-borda-vermelha' } });
}

async function perguntarEngavetar(tipo, nomeA, nomeB) {
    const plural = GAVETAS_CFG[tipo].plural;
    const conf = await Swal.fire({
        title: `Engavetar ${plural}?`,
        text: `Deseja engavetar "${nomeA}" e "${nomeB}"?`,
        icon: 'question',
        background: '#111',
        color: '#fff',
        allowOutsideClick: false,
        showCancelButton: true,
        confirmButtonText: 'Sim',
        cancelButtonText: 'Não',
        confirmButtonColor: '#890000',
        cancelButtonColor: '#444',
        customClass: { popup: 'popup-borda-vermelha' }
    });
    if (!conf.isConfirmed) return;

    const dados = await abrirModalGaveta({ titulo: 'Nova Gaveta' });
    if (!dados) return;

    const campos = {
        [caminhoItem(tipo, nomeA, 'gaveta')]: dados.nome,
        [caminhoItem(tipo, nomeB, 'gaveta')]: dados.nome
    };
    if (!gavetaExiste(tipo, dados.nome)) campos[caminhoGaveta(tipo, dados.nome)] = { cor: corHexParaInt(dados.cor) };

    try {
        await salvarCamposPersonagem(campos);
        _gavetasAbertas[tipo].add(dados.nome);
        await recarregarAbaDinamicamente(GAVETAS_CFG[tipo].abaId);
    } catch (err) { erroGaveta(err); }
}

async function adicionarNaGaveta(tipo, nomeItem, gaveta) {
    try {
        await salvarCamposPersonagem({ [caminhoItem(tipo, nomeItem, 'gaveta')]: gaveta });
        _gavetasAbertas[tipo].add(gaveta);
        await recarregarAbaDinamicamente(GAVETAS_CFG[tipo].abaId);
    } catch (err) { erroGaveta(err); }
}

window.tirarDaGaveta = async function(nomeItem, tipo = 'habilidades') {
    try {
        await salvarCamposPersonagem({ [caminhoItem(tipo, nomeItem, 'gaveta')]: null });
        await recarregarAbaDinamicamente(GAVETAS_CFG[tipo].abaId);
    } catch (err) { erroGaveta(err); }
};

window.editarGaveta = async function(botao) {
    const card = botao.closest('.gaveta-card');
    const tipo = tipoDaLista(card);
    const nomeOriginal = card.dataset.gaveta;

    const dados = await abrirModalGaveta({
        titulo: 'Editar Gaveta',
        nomeInicial: nomeOriginal,
        corInicial: card.dataset.cor
    });
    if (!dados) return;

    if (dados.nome !== nomeOriginal && gavetaExiste(tipo, dados.nome)) {
        Swal.fire({ icon: 'warning', title: 'Já existe uma gaveta com esse nome', background: '#111', color: '#fff', customClass: { popup: 'popup-borda-vermelha' } });
        return;
    }

    const novaCor = corHexParaInt(dados.cor);
    const campos = {};

    if (dados.nome === nomeOriginal) {
        campos[caminhoGaveta(tipo, nomeOriginal, 'cor')] = novaCor;
    } else {
        campos[caminhoGaveta(tipo, dados.nome)] = { cor: novaCor };
        campos[caminhoGaveta(tipo, nomeOriginal)] = null;
        card.querySelectorAll('.habilidade-card').forEach(c => {
            campos[caminhoItem(tipo, c.dataset.nomeHab, 'gaveta')] = dados.nome;
        });
    }

    try {
        await salvarCamposPersonagem(campos);
        if (dados.nome !== nomeOriginal) {
            _gavetasAbertas[tipo].delete(nomeOriginal);
            _gavetasAbertas[tipo].add(dados.nome);
        }
        await recarregarAbaDinamicamente(GAVETAS_CFG[tipo].abaId);
    } catch (err) { erroGaveta(err); }
};

window.excluirGaveta = async function(botao) {
    const card = botao.closest('.gaveta-card');
    const tipo = tipoDaLista(card);
    const nome = card.dataset.gaveta;

    const conf = await Swal.fire({
        title: `Apagar a gaveta "${nome}"?`,
        text: `As ${GAVETAS_CFG[tipo].plural} dentro dela voltam para a listagem normal.`,
        icon: 'warning',
        background: '#111',
        color: '#fff',
        allowOutsideClick: false,
        showCancelButton: true,
        confirmButtonText: 'Sim, apagar',
        cancelButtonText: 'Cancelar',
        confirmButtonColor: '#890000',
        cancelButtonColor: '#444',
        customClass: { popup: 'popup-borda-vermelha' }
    });
    if (!conf.isConfirmed) return;

    const campos = { [caminhoGaveta(tipo, nome)]: null };
    card.querySelectorAll('.habilidade-card').forEach(c => {
        campos[caminhoItem(tipo, c.dataset.nomeHab, 'gaveta')] = null;
    });

    try {
        await salvarCamposPersonagem(campos);
        _gavetasAbertas[tipo].delete(nome);
        await recarregarAbaDinamicamente(GAVETAS_CFG[tipo].abaId);
    } catch (err) { erroGaveta(err); }
};

async function reordenarRaiz(tipo, nome, nomeRef, depois) {
    const raiz = cardsRaiz(tipo);
    const card = raiz.find(c => c.dataset.nomeHab === nome);
    const ref = raiz.find(c => c.dataset.nomeHab === nomeRef);
    if (!card || !ref) return;

    const slots = raiz.map(c => parseInt(c.dataset.posicao));
    const validos = slots.every(n => !isNaN(n)) && new Set(slots).size === slots.length;
    const valores = validos ? slots.slice().sort((a, b) => a - b) : raiz.map((_, i) => i);

    if (depois) ref.after(card); else ref.before(card);

    const campos = {};
    cardsRaiz(tipo).forEach((c, i) => {
        c.dataset.posicao = valores[i];
        campos[caminhoItem(tipo, c.dataset.nomeHab, 'posicao')] = valores[i];
    });

    try { await salvarCamposPersonagem(campos); }
    catch (err) { erroGaveta(err); }
}

(function iniciarDragGavetas() {
    if (window._dragGavIniciado) return;
    window._dragGavIniciado = true;

    let estado = null;

    function moverGhost() {
        estado.ghost.style.left = (estado.x + 12) + 'px';
        estado.ghost.style.top = (estado.y + 12) + 'px';
    }

    function limparIndicadores() {
        document.querySelectorAll('.drop-engavetar')
            .forEach(el => el.classList.remove('drop-engavetar'));
    }

    function removerPlaceholder() {
        if (estado && estado.ph) estado.ph.remove();
    }

    function posicionarPlaceholder(refCard, depois) {
        const ph = estado.ph;
        const jaNoLugar = ph.isConnected &&
            (depois ? refCard.nextElementSibling === ph : refCard.previousElementSibling === ph);
        if (jaNoLugar) return;
        if (depois) refCard.after(ph); else refCard.before(ph);
    }

    function atualizarAlvo() {
        limparIndicadores();
        estado.alvo = null;

        const lista = listaGav(estado.tipoLista);
        const aba = document.getElementById(GAVETAS_CFG[estado.tipoLista].abaId);
        if (!lista || !aba) return;

        const ar = aba.getBoundingClientRect();
        if (estado.x < ar.left || estado.x > ar.right || estado.y < ar.top || estado.y > ar.bottom) {
            removerPlaceholder();
            return;
        }

        const el = document.elementFromPoint(estado.x, estado.y);
        const gaveta = el && el.closest('.gaveta-card');
        if (gaveta && lista.contains(gaveta)) {
            removerPlaceholder();
            gaveta.classList.add('drop-engavetar');
            estado.alvo = { tipo: 'gaveta', el: gaveta };
            return;
        }

        const ph = estado.ph;
        const alturaPh = ph.isConnected ? ph.offsetHeight + 10 : 0;

        const naturais = cardsRaiz(estado.tipoLista)
            .filter(c => c !== estado.card)
            .map(c => {
                const r = c.getBoundingClientRect();
                const depoisDoPh = ph.isConnected &&
                    (ph.compareDocumentPosition(c) & Node.DOCUMENT_POSITION_FOLLOWING);
                const top = r.top - (depoisDoPh ? alturaPh : 0);
                return { c, top, bottom: top + r.height, h: r.height };
            });

        if (!naturais.length) { removerPlaceholder(); return; }

        const y = estado.y;
        const dentro = naturais.find(n => y >= n.top && y <= n.bottom);

        if (dentro) {
            const borda = Math.min(dentro.h * 0.25, 22);
            const rel = y - dentro.top;

            if (rel < borda) {
                posicionarPlaceholder(dentro.c, false);
                estado.alvo = { tipo: 'antes', el: dentro.c };
            } else if (rel > dentro.h - borda) {
                posicionarPlaceholder(dentro.c, true);
                estado.alvo = { tipo: 'depois', el: dentro.c };
            } else {
                removerPlaceholder();
                dentro.c.classList.add('drop-engavetar');
                estado.alvo = { tipo: 'engavetar', el: dentro.c };
            }
            return;
        }

        const idx = naturais.filter(n => (n.top + n.bottom) / 2 < y).length;
        if (idx >= naturais.length) {
            const ultimo = naturais[naturais.length - 1].c;
            posicionarPlaceholder(ultimo, true);
            estado.alvo = { tipo: 'depois', el: ultimo };
        } else {
            const proximo = naturais[idx].c;
            posicionarPlaceholder(proximo, false);
            estado.alvo = { tipo: 'antes', el: proximo };
        }
    }

    function autoScroll() {
        if (!estado) return;
        const aba = document.getElementById(GAVETAS_CFG[estado.tipoLista].abaId);
        let rolou = false;

        if (aba) {
            const r = aba.getBoundingClientRect();
            if (estado.y < r.top + 50)         { aba.scrollTop -= 12; rolou = true; }
            else if (estado.y > r.bottom - 50) { aba.scrollTop += 12; rolou = true; }
        }
        if (estado.y < 50)                           { window.scrollBy(0, -12); rolou = true; }
        else if (estado.y > window.innerHeight - 50) { window.scrollBy(0, 12);  rolou = true; }

        if (rolou) atualizarAlvo();
    }

    function encerrar() {
        if (!estado) return null;
        const { card, ghost, ph, scrollTimer, alvo, tipoLista } = estado;
        clearInterval(scrollTimer);
        ghost.remove();
        ph.remove();
        card.classList.remove('arrastando');
        document.body.classList.remove('dnd-ativo');
        limparIndicadores();
        estado = null;
        return { card, alvo, tipoLista };
    }

    document.addEventListener('pointerdown', (e) => {
        const handle = e.target.closest('.lista-gavetas > .habilidade-card .change-position');
        if (!handle || !window.podeEditar) return;
        if (e.pointerType === 'mouse' && e.button !== 0) return;

        const tipoLista = tipoDaLista(handle);
        if (document.getElementById(GAVETAS_CFG[tipoLista].buscaId)?.value.trim()) return;

        e.preventDefault();
        const card = handle.closest('.habilidade-card');

        const header = card.querySelector('.header-habilidade');
        const ph = document.createElement('div');
        ph.className = 'dnd-placeholder';
        ph.style.height = ((header ? header.offsetHeight : 40) + 32) + 'px';
        card.after(ph);

        const ghost = document.createElement('div');
        ghost.className = 'dnd-ghost';
        ghost.textContent = card.dataset.nomeHab;
        document.body.appendChild(ghost);

        card.classList.add('arrastando');
        document.body.classList.add('dnd-ativo');

        estado = { tipoLista, card, ghost, ph, alvo: null, x: e.clientX, y: e.clientY, scrollTimer: setInterval(autoScroll, 16) };
        moverGhost();
        if (handle.setPointerCapture) { try { handle.setPointerCapture(e.pointerId); } catch (_) {} }
    });

    document.addEventListener('pointermove', (e) => {
        if (!estado) return;
        e.preventDefault();
        estado.x = e.clientX;
        estado.y = e.clientY;
        moverGhost();
        atualizarAlvo();
    });

    document.addEventListener('pointerup', async () => {
        const fim = encerrar();
        if (!fim || !fim.alvo) return;

        const nome = fim.card.dataset.nomeHab;
        const t = fim.tipoLista;
        const { tipo, el } = fim.alvo;

        if (tipo === 'gaveta')         await adicionarNaGaveta(t, nome, el.dataset.gaveta);
        else if (tipo === 'engavetar') await perguntarEngavetar(t, nome, el.dataset.nomeHab);
        else                           await reordenarRaiz(t, nome, el.dataset.nomeHab, tipo === 'depois');
    });

    document.addEventListener('pointercancel', () => { encerrar(); });
})();

window.rolarAtaqueCompleto = async function(nomeAtaque, pericia, bonusAtkStr, danoBase, danoSecundario, atributoRef, margemAmeacaStr, multiplicadorStr, modoAtaque) {
    
    if (!pericia || String(pericia).toUpperCase() === 'PADRÃO') {
        pericia = 'Luta';
    }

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
    await sortearRT();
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

function filtrarListaComGavetas(tipo, msgId, msgTexto) {
    const cfg = GAVETAS_CFG[tipo];
    const termo = document.getElementById(cfg.buscaId).value.toLowerCase().trim();
    const lista = listaGav(tipo);
    if (!lista) return;

    const idResultados = 'busca-resultados-' + tipo;
    let resultados = document.getElementById(idResultados);
    if (!resultados) {
        resultados = document.createElement('div');
        resultados.id = idResultados;
        resultados.style.cssText = 'display: none; flex-direction: column; width: 100%;';
        lista.after(resultados);
    }

    const buscando = termo !== '';
    lista.style.display = buscando ? 'none' : 'flex';
    resultados.style.display = buscando ? 'flex' : 'none';
    resultados.innerHTML = '';
    if (!buscando) return;

    const cards = Array.from(lista.querySelectorAll('.habilidade-card'))
        .filter(c => c.querySelector('h4').innerText.toLowerCase().includes(termo));

    if (!cards.length) {
        const msg = document.createElement('p');
        msg.id = msgId;
        msg.style.cssText = 'text-align:center; margin-top:20px; color:#888; font-style:italic;';
        msg.innerText = msgTexto;
        resultados.appendChild(msg);
        return;
    }

    cards.forEach(card => {
        const clone = card.cloneNode(true);
        clone.querySelectorAll('.change-position, .remover-da-gaveta').forEach(el => el.remove());
        clone.style.display = '';
        resultados.appendChild(clone);
    });
}

function filtrarHabilidades() {
    filtrarListaComGavetas('habilidades', 'msg-vazia-habs', 'Nenhuma habilidade encontrada');
}

function filtrarMagias() {
    filtrarListaComGavetas('magias', 'msg-vazia-magias', 'Nenhuma magia encontrada');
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
    await sortearRT();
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
            let descLimpa = (ap.descricao || '')
                .replace(/<\/p>\s*<p>/gi, '\n')
                .replace(/<br\s*\/?>/gi, '\n')
                .replace(/<[^>]*>?/gm, '')
                .trim();

            aprimoramentosHTML += `
                <div class="sub-item-form aprimoramento-item" style="display: flex; gap: 10px; align-items: flex-start; margin-bottom: 10px; background: #1a1a1a; padding: 10px; border-radius: 4px;">
                    <input type="text" class="aprim-custo" value="${ap.custo}" placeholder="Ex: +2 PM" style="${swalInputDark}; width: 100px; flex-shrink: 0;">
                    <textarea class="aprim-desc" placeholder="Descrição do aprimoramento..." style="${swalInputDark}; flex: 1; resize: vertical;">${descLimpa}</textarea>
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

            if (['_gavetas', 'atributoChaveInfo'].includes(nomeDigitado)) {
                Swal.showValidationMessage('Esse nome é reservado.');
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
            const atualizacoes = {};

            if (isEdit && nomeAtual !== dataRetorno.nome) {
                atualizacoes[cam('magia', nomeAtual)] = null;
            }

            const novaMagia = dataRetorno.dados;
            if (isEdit) {
                if (info.posicao != null) novaMagia.posicao = info.posicao;
                if (info.gaveta) novaMagia.gaveta = info.gaveta;
            }
            atualizacoes[cam('magia', dataRetorno.nome)] = novaMagia;

            fetch(`/personagem/${persoId}/atualizar-multiplos`, {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ campos: atualizacoes })
            }).then(() => {
                Swal.fire({
                    icon: 'success', title: 'Magia Salva!', background: '#111', color: '#fff',
                    customClass: { popup: 'popup-borda-vermelha' },
                    showConfirmButton: false, timer: 1500
                }).then(() => recarregarAbaDinamicamente('aba-magias'));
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
                body: JSON.stringify({ campos: { [cam('magia', nome)]: null } })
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
    await sortearRT();
}

function criarHabilidade() {
    const posicoesHabs = Array.from(document.querySelectorAll('#lista-habilidades-sortable .habilidade-card'))
                          .map(c => parseInt(c.dataset.posicao) || 0);
    const novaPosicao = posicoesHabs.length > 0 ? Math.max(...posicoesHabs) + 1 : 0;

    abrirModalHabilidade(false, '', '', '', novaPosicao, '');
}

function editarHabilidade(nomeAtual, tagAtual, botaoElemento) {
    const card = botaoElemento.closest('.habilidade-card');

    const divDescricao = card.querySelector('.texto-desc-hab');
    const descAtual = divDescricao ? divDescricao.innerHTML : '';

    const posicaoReal = card ? card.getAttribute('data-posicao') : 0;
    const gavetaAtual = card ? (card.dataset.gaveta || '') : '';

    abrirModalHabilidade(true, nomeAtual, tagAtual, descAtual, posicaoReal, gavetaAtual);
}

let quillHab;

function abrirModalHabilidade(isEdit, nomeAtual, tagAtual, descAtual, posicaoAtual, gavetaAtual = '') {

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
            
            if (['_gavetas'].includes(nomeDigitado)) {
                Swal.showValidationMessage('Esse nome é reservado.');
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
                atualizacoes[cam('habilidades', nomeAtual)] = null;
            }
            
            let novaHabilidadeData = {
                descricao: dados.novaDesc,
                tag: dados.novaTag
            };

            const pos = parseInt(posicaoAtual);
            if (!isNaN(pos)) {
                novaHabilidadeData.posicao = pos;
            }

            if (gavetaAtual) {
                novaHabilidadeData.gaveta = gavetaAtual;
            }

            atualizacoes[cam('habilidades', dados.novoNome)] = novaHabilidadeData;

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
                body: JSON.stringify({ campos: { [cam('habilidades', nome)]: null } })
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

            if (abaId === 'aba-habilidades') restaurarGavetasAbertas('habilidades');
            if (abaId === 'aba-magias') restaurarGavetasAbertas('magias');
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

async function atualizarTibaresCobre(input) {
    const persoId = window.location.pathname.split('/').pop();
    const valorTibaresCobre = parseInt(input.value) || 0; 
    
    input.value = valorTibaresCobre; 

    try {
        await fetch(`/api/personagem/${persoId}/atualizar-status`, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ "inventario.tibaresCobre": valorTibaresCobre }) 
        });
    } catch (error) {
        console.error("Erro ao salvar tibares de cobre:", error);
    }
}

async function atualizarTibaresOuro(input) {
    const persoId = window.location.pathname.split('/').pop();
    const valorTibaresOuro = parseInt(input.value) || 0; 
    
    input.value = valorTibaresOuro; 

    try {
        await fetch(`/api/personagem/${persoId}/atualizar-status`, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ "inventario.tibaresOuro": valorTibaresOuro }) 
        });
    } catch (error) {
        console.error("Erro ao salvar tibares de ouro:", error);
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
    const idAtual = item.id || null;
    const nomeAtual = item.nome || '';
    const descAtual = item.descricao || '';
    
    const tipoAtual = (item.tipo || 'Armas').trim();
    const categoriaAtual = (item.categoria || '').trim();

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

window.alternarEquipamento = async function(checkboxEl, chave) {
    const isEquipado = checkboxEl.checked;
    const item = window.inventarioData[chave];

    if (!item) return;

    item.equipado = isEquipado;

    atualizarDefesaLocal();

    const cardEl = checkboxEl.closest('.item-card');
    if (cardEl) {
        cardEl.style.transition = "background 0.3s";
        cardEl.style.backgroundColor = isEquipado ? "#332222" : "#222";
    }

    const persoId = document.getElementById('personagem-id')?.value || window.location.pathname.split('/').pop();

    try {
        const res = await fetch(`/api/personagem/${persoId}/equipar-item`, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({
                idItem: item.id,
                nomeItem: item.nome,
                equipado: isEquipado
            })
        });

        if (!res.ok) throw new Error(`Falha ao equipar (${res.status})`);

        const tipoItem = (item.tipo || item.categoria || '').toLowerCase();
        if (['armas', 'arma', 'escudos', 'escudo'].includes(tipoItem)) {
            await recarregarAbaDinamicamente('aba-ataques');
        }
    } catch (err) {
        console.error("Erro ao equipar item:", err);
        checkboxEl.checked = !isEquipado;
        item.equipado = !isEquipado;
        atualizarDefesaLocal();
        if (cardEl) cardEl.style.backgroundColor = !isEquipado ? "#332222" : "#222";
        Swal.fire({
            title: 'Ops!',
            text: 'Falha ao salvar no servidor. Verifique sua conexão.',
            icon: 'error',
            background: '#111', color: '#fff'
        });
    }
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

    const classeHb = window.classeHomebrewAtual === true;
    const usaHb = classeHb || window.usaHomebrewAtual === true;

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

            <div style="text-align: left; font-family: sans-serif; margin-top: 20px;">
                <label style="display: flex; align-items: center; gap: 10px; font-weight: bold; font-size: 14px; cursor: ${classeHb ? 'not-allowed' : 'pointer'};">
                    <input type="checkbox" id="swal-usa-homebrew"
                           ${usaHb ? 'checked' : ''} ${classeHb ? 'disabled' : ''}
                           style="transform: scale(1.3); accent-color: #890000; cursor: ${classeHb ? 'not-allowed' : 'pointer'};">
                    Usa Homebrews
                </label>
                ${classeHb ? '<small style="display: block; margin-top: 6px; color: #888;">Sempre ativo: este personagem tem uma classe homebrew.</small>' : ''}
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
                permissaoEdicao: document.getElementById('swal-edicao').value,
                usaHomebrew: classeHb ? true : document.getElementById('swal-usa-homebrew').checked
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
                window.usaHomebrewAtual = formValues.usaHomebrew;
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

async function copiarPersonagem(idDocPersonagem, nomePersonagem) {
    const confirmacao = await Swal.fire({
        title: 'Copiar Personagem?',
        text: `Deseja criar uma cópia de "${nomePersonagem}" para a sua conta?`,
        icon: 'question',
        showCancelButton: true,
        background: '#111',
        confirmButtonColor: '#890000',
        cancelButtonColor: '#333',
        color: '#fff',
        confirmButtonText: 'Sim, copiar!',
        cancelButtonText: 'Cancelar',
        customClass: { popup: 'popup-borda-vermelha' }
    });

    if (confirmacao.isConfirmed) {
        try {
            const response = await fetch(`/api/personagem/${idDocPersonagem}/duplicar`, {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' }
            });

            const result = await response.json();

            if (result.success) {
                await Swal.fire({
                    title: 'Copiado!',
                    text: result.message,
                    icon: 'success',
                    background: '#111',
                    color: '#fff',
                    confirmButtonColor: '#890000',
                    customClass: { popup: 'popup-borda-vermelha' }
                });

                if (result.novoId) {
                    window.location.href = `/personagem/${result.novoId}`;
                } else {
                    window.location.href = '/personagens';
                }
            } else {
                Swal.fire({
                    title: 'Erro',
                    text: result.message,
                    icon: 'error',
                    background: '#111',
                    color: '#fff',
                    customClass: { popup: 'popup-borda-vermelha' }
                });
            }
        } catch (error) {
            console.error('Erro ao duplicar personagem:', error);
            Swal.fire({
                title: 'Erro',
                text: 'Falha ao conectar com o servidor.',
                icon: 'error',
                background: '#111',
                color: '#fff',
                customClass: { popup: 'popup-borda-vermelha' }
            });
        }
    }
}

// Parceiros

const nivelParceiro = ['Iniciante', 'Veterano', 'Mestre'];

const tipoParceiro = [
    'Adepto', 'Ajudante', 'Assassino', 'Atirador', 'Combatente', 'Destruidor', 
    'Fortão', 'Guardião', 'Magivocador', 'Médico', 'Perseguidor', 'Vigilante', 
    'Montaria', 'Capanga', 'Outros'
];

const descParceiro = {
    'Adepto': 'Iniciante: o custo para lançar suas magias de 1° círculo diminui –1 PM. Veterano: como acima, mas também reduz o custo de suas magias de 2° círculo. Mestre: como acima, e esta redução se torna cumulativa com outras reduções.',
    'Ajudante': 'Iniciante: você recebe +2 em duas perícias. Veterano: muda para +2 em três perícias. Mestre: muda para +4 em três perícias. As perícias são definidas pelo parceiro. Um ajudante não pode fornecer bônus em Luta ou Pontaria.',
    'Assassino': 'Iniciante: você pode usar a habilidade Ataque Furtivo +1d6. Se já possui a habilidade, o bônus é cumulativo. Veterano: além do Ataque Furtivo, fornece bônus por flanquear contra um inimigo por rodada. Mestre: muda o dano do Ataque Furtivo para +2d6. Note que, além de fornecer +2 em testes de ataque corpo a corpo, o bônus por flanquear facilita que o personagem use seu Ataque Furtivo.',
    'Atirador': 'Iniciante: uma vez por rodada, você recebe +1d6 em uma rolagem de dano à distância. Veterano: muda para +1d10. Mestre: muda para +2d8.',
    'Combatente': 'Iniciante: uma vez por rodada, você recebe +1d6 em uma rolagem de dano à distância. Veterano: muda para +1d10. Mestre: muda para +2d8.',
    'Destruidor': 'Iniciante: uma vez por rodada, como uma ação livre, você pode gastar 1 PM para causar 2d6 pontos de dano de ácido, eletricidade, fogo ou frio (de acordo com o parceiro) em um alvo em alcance curto. Veterano: como acima, mas você também pode gastar 2 PM para causar 4d6 pontos de dano. Mestre: como acima, mas você também pode gastar 4 PM para causar 6d6 pontos de dano em uma área de 6m de raio em alcance médio.',
    'Fortão': 'Iniciante: uma vez por rodada, você recebe +1d8 em uma rolagem de dano corpo a corpo. Veterano: muda para +1d12. Mestre: muda para +3d6.',
    'Guardião': 'Iniciante: você recebe +2 na Defesa. Veterano: muda para +3. Mestre: muda para +4 na Defesa e +2 em testes de resistência.',
    'Magivocador': 'Iniciante: o dano de suas magias aumenta em +1 dado do mesmo tipo. Veterano: como acima, e a CD para resistir a suas magias aumenta em +1. Mestre: como acima, mas dobra os bônus (para um total de +2 dados de dano e +2 na CD).',
    'Médico': 'Iniciante: uma vez por rodada você pode gastar 1 PM para curar 1d8+1 PV de uma criatura adjacente. Veterano: como acima, mas você pode gastar 3 PM para curar 3d8+3 PV ou remover uma condição prejudicial (como abalado ou fatigado). Mestre: como acima, mas você também pode gastar 5 PM para curar 6d8+6 PV.',
    'Perseguidor': 'Iniciante: +2 em Percepção e Sobrevivência. Veterano: você pode usar Sentidos Aguçados. Mestre: você pode usar Percepção às Cegas.',
    'Vigilante': 'Iniciante: +2 em Percepção e Iniciativa. Veterano: você pode usar Esquiva Sobrenatural. Mestre: você pode usar Olhos nas Costas.',
    'Montaria': '',
    'Capanga': '',
    'Outros': ''
};

const tipoMontaria = ['Cavalo', 'Cão de Caça', 'Lobo-Das-Cavernas', 'Grifo', 'Gorlogg', 'Trobo', 'Javali Doherita'];

const descMontaria = {
    'Cavalo': 'Iniciante: seu deslocamento muda para 12m e você recebe uma ação de movimento extra por turno (apenas para se deslocar). Veterano: como acima, mas seu deslocamento muda para 15m e você recebe +2 em ataques corpo a corpo. Mestre: como acima, mas você recebe uma segunda ação de movimento extra por turno (novamente, apenas para se deslocar).',
    'Cão de Caça': 'Iniciante: seu deslocamento muda para 9m, você pode usar faro e recebe uma ação de movimento extra por turno (apenas para se deslocar). Veterano: como acima, mas seu deslocamento muda para 12m e você recebe +2 na Defesa. Mestre: como acima; além disso, uma vez por rodada, quando acerta um ataque corpo a corpo, você pode fazer a manobra derrubar como uma ação livre.',
    'Lobo-Das-Cavernas': 'Iniciante: seu deslocamento muda para 12m e você recebe uma ação de movimento extra por turno (apenas para se deslocar). Veterano: como acima, mas seu deslocamento muda para 15m e, uma vez por rodada, você recebe +1d8 em uma rolagem de dano corpo a corpo. Mestre: como acima; além disso, uma vez por rodada, quando acerta um ataque corpo a corpo, você pode fazer a manobra derrubar como uma ação livre.',
    'Grifo': 'Iniciante: uma vez por rodada, você recebe +1d8 em uma rolagem de dano corpo a corpo (um grifo iniciante é um filhote e não pode ser usado como montaria). Veterano: como acima, mas pode ser usado como montaria, mudando seu deslocamento para voo 18m. Mestre: como acima, mas você recebe uma ação de movimento extra por turno (apenas para se deslocar).',
    'Gorlogg': 'Iniciante: seu deslocamento muda para 12m e, uma vez por rodada, você recebe +1d6 em uma rolagem de dano corpo a corpo. Veterano: como acima, mas o bônus em rolagens de dano corpo a corpo muda para +1d10. Mestre: seu deslocamento muda para 15m e o bônus em rolagens de dano corpo a corpo muda para +2d8.',
    'Trobo': 'Iniciante: seu deslocamento muda para 9m e você recebe uma ação de movimento extra por turno (apenas para se deslocar) e +1 em testes de resistência. Veterano: como acima, mas seu deslocamento muda para 12m e o bônus em testes de resistência muda para +2. Mestre: como acima, mas o bônus em testes de resistência muda para +5.',
    'Javali Doherita': 'Iniciante: seu deslocamento muda para 9m e, se você fizer uma investida montada, causa +1d8 pontos de dano. Veterano: você recebe uma ação de movimento extra por turno (apenas para se deslocar) e seu bônus de dano em investidas montadas aumenta para +2d6. Mestre: seu deslocamento muda para 12m e, quando faz uma investida montada, você ignora 10 pontos de redução de dano do alvo.'
};

const tipoCapanga = ['Bando Goblinóide', 'Esqueletos Animados', 'Pelotão de Infantaria', 'Tripulação', 'Turba de Camponeses', 'Unidade de Arqueiros'];

const descCapanga = {
    'Bando Goblinóide': 'Iniciante: cinco goblinóides (deslocamento 9m, Defesa 15, dano 1d6+1 de corte cada). Veterano: o grupo aumenta para seis goblinóides infantes. Mestre: o grupo aumenta para sete goblinóides e o dano deles se torna 2d4+2.',
    'Esqueletos Animados': 'Iniciante: quatro esqueletos (deslocamento 9m, Defesa 18, dano 1d6+1 de corte cada). Veterano: o grupo aumenta para cinco esqueletos e eles recebem redução de corte, frio e perfuração 5. Mestre: o grupo aumenta para seis esqueletos e o dano deles se torna 1d8+2.',
    'Pelotão de Infantaria': 'Iniciante: quatro infantes (deslocamento 9m, Defesa 16, dano 2d4+1 de corte cada). Veterano: o grupo aumenta para cinco infantes. Mestre: o grupo aumenta para seis infantes e a Defesa deles aumenta para 18.',
    'Tripulação': 'Iniciante: quatro tripulantes (deslocamento 9m, Defesa 14, dano 1d6 de corte cada; fornecem +1 em Pilotagem). Veterano: a equipe aumenta para cinco tripulantes e o bônus em Pilotagem aumenta para +2. Mestre: a equipe aumenta para seis tripulantes, o dano deles se torna 1d8 e o bônus em Pilotagem aumenta para +5.',
    'Turba de Camponeses': 'Iniciante: seis camponeses (deslocamento 9m, Defesa 10, dano 1d6 de perfuração cada). Veterano: o grupo aumenta para oito camponeses. Mestre: o grupo aumenta para dez camponeses e o dano deles se torna 1d6+1.',
    'Unidade de Arqueiros': 'Iniciante: quatro arqueiros (deslocamento 9m, Defesa 14, dano 1d6 de perfuração cada). Veterano: o grupo aumenta para cinco arqueiros. Mestre: o grupo aumenta para seis arqueiros e o dano deles se torna 1d8.'
};

const periciaParaAtributo = {
    "ACROBACIA+": "destreza",
    "ADESTRAMENTO*": "carisma",
    "ATLETISMO": "força",
    "ATUAÇÃO": "carisma",
    "CAVALGAR": "destreza",
    "CONHECIMENTO*": "inteligência",
    "CURA": "sabedoria",
    "DIPLOMACIA": "carisma",
    "ENGANAÇÃO": "carisma",
    "FORTITUDE": "constituição",
    "FURTIVIDADE+": "destreza",
    "GUERRA*": "inteligência",
    "INICIATIVA": "destreza",
    "INTIMIDAÇÃO": "carisma",
    "INTUIÇÃO": "sabedoria",
    "INVESTIGAÇÃO": "inteligência",
    "JOGATINA*": "carisma",
    "LADINAGEM*+": "destreza",
    "LUTA": "força",
    "MISTICISMO*": "inteligência",
    "NOBREZA*": "inteligência",
    "OFÍCIO*": "inteligência",
    "PERCEPÇÃO": "sabedoria",
    "PILOTAGEM*": "destreza",
    "PONTARIA": "destreza",
    "REFLEXOS": "destreza",
    "RELIGIÃO*": "sabedoria",
    "SOBREVIVÊNCIA": "sabedoria",
    "VONTADE": "sabedoria"
};

const tiposPropósitos = [
    'Corpo a Corpo', 
    'Ataque a Distância (Arremesso)',
    'Ataque a Distância (Disparo)',
];

const tiposAlcances = [
    '-',
    'Curto (9m)',
    'Médio (18m)',
    'Longo (30m)',
];

const tiposMelhorAmigo = [
    'Animal', 
    'Construto', 
    'Espírito', 
    'Monstro', 
    'Morto-Vivo'
];

const tamanhosMelhorAmigo = [
    'Pequeno', 
    'Médio', 
    'Grande'
];

const tiposNivelPersonagem = [
    'Nível do Treinador ou classe principal', 
    'Nível do Personagem'
];

function filtrarParceiros() {
    let input = document.getElementById('buscaParceiros').value.toLowerCase();
    let cards = document.querySelectorAll('.parceiro-card');
    cards.forEach(card => {
        let nome = card.getAttribute('data-nome') || '';
        card.style.display = nome.includes(input) ? 'block' : 'none';
    });
}

async function rolarAtributoParceiro(nomeParceiro, atributo, valor) {
    let d20 = Math.floor(Math.random() * 20) + 1;
    let total = d20 + parseInt(valor);
    let cor = d20 === 20 ? '#2bff00' : (d20 === 1 ? '#ff4d4d' : '#ffffff');
    let sinal = valor >= 0 ? '+' : '';

    Swal.fire({
        title: `Teste de ${atributo.toUpperCase()} (${nomeParceiro})`,
        html: `<div style="font-size: 3rem; font-weight: bold; color: ${cor};">${total}</div>
               <div style="color: #aaa; font-size: 1.1rem; margin-top: 10px;">${d20} ${sinal} ${Math.abs(valor)}</div>`,
        background: '#111', color: '#fff', position: 'bottom-end', backdrop: false,
        showConfirmButton: false, showCloseButton: true, width: '400px', padding: '10px',
        customClass: { popup: 'popup-borda-vermelha' }
    });
    
    await registrarRolagemHistorico(`Teste de ${atributo.toUpperCase()} (${nomeParceiro})`, `${d20} ${sinal} ${Math.abs(valor)} = ${total}`);
    await sortearRT();
}

async function rolarPericiaParceiro(nomeParceiro, nomePericia, totalPericia) {
    let d20 = Math.floor(Math.random() * 20) + 1;
    let resultado = d20 + totalPericia;
    let cor = d20 === 20 ? '#2bff00' : (d20 === 1 ? '#ff4d4d' : '#ffffff');
    let sinal = totalPericia >= 0 ? '+' : '';

    Swal.fire({
        title: `Teste de ${nomePericia} (${nomeParceiro})`,
        html: `<div style="font-size: 3rem; font-weight: bold; color: ${cor};">${resultado}</div>
               <div style="color: #aaa; font-size: 1.1rem; margin-top: 10px;">${d20} ${sinal} ${Math.abs(totalPericia)}</div>`,
        background: '#111', color: '#fff', position: 'bottom-end', backdrop: false,
        showConfirmButton: false, showCloseButton: true, width: '400px', padding: '10px',
        customClass: { popup: 'popup-borda-vermelha' }
    });
    
    await registrarRolagemHistorico(`Teste de ${nomePericia} (${nomeParceiro})`, `${d20} ${sinal} ${Math.abs(totalPericia)} = ${resultado}`);
    await sortearRT();
}

async function rolarAtaqueParceiro(parceiroJSON, nomeAtaque) {
    let p = JSON.parse(decodeURIComponent(parceiroJSON));
    let atk = p.ataques[nomeAtaque];
    if(!atk) return;

    let isDistancia = (atk.proposito || '').toLowerCase().includes('distância');
    let nomePericia = isDistancia ? 'PONTARIA' : 'LUTA';
    let infoPericia = (p.pericias && p.pericias[nomePericia]) ? p.pericias[nomePericia] : {atributo: isDistancia ? 'destreza' : 'força', treinada: false, outros: 0};
    
    let attrStr = infoPericia.atributo || (isDistancia ? 'destreza' : 'força');
    let valorAtributo = parseInt(p.atributos ? p.atributos[attrStr] : 0) || 0;
    
    let nivel = parseInt(p.nivelSalvo) || 1;
    let bonusTreino = infoPericia.treinada ? (nivel >= 15 ? 6 : (nivel >= 7 ? 4 : 2)) : 0;
    let totalPericia = Math.floor(nivel / 2) + valorAtributo + bonusTreino + parseInt(infoPericia.outros || 0);
    
    let bonusAtaque = parseInt(atk.bonus) || 0;
    let d20 = Math.floor(Math.random() * 20) + 1;
    let resultadoAtaque = d20 + totalPericia + bonusAtaque;

    let isCritico = d20 >= (parseInt(atk.margemAmeaca) || 20);
    let vezesRolar = isCritico ? (parseInt(atk.multiplicador) || 2) : 1;
    let corAcerto = isCritico ? '#2bff00' : (d20 === 1 ? '#ff4d4d' : '#fff');

    let parseDice = (str) => {
        if(!str || str === '0') return {total: 0, rollStr: ''};
        let p = str.toLowerCase().split('d');
        if(p.length !== 2) return {total: parseInt(str) || 0, rollStr: str};
        let q = parseInt(p[0]) || 1, f = parseInt(p[1]) || 1, s = 0, rolls=[];
        for(let i=0; i<q; i++) { let r = Math.floor(Math.random() * f) + 1; s += r; rolls.push(r); }
        return {total: s, rollStr: `${rolls.join('+')}`};
    };

    let somaDanoPrincipal = 0; let rollsDano = [];
    for(let i=0; i<vezesRolar; i++) {
        let r = parseDice(atk.dano); somaDanoPrincipal += r.total; if(r.rollStr) rollsDano.push(r.rollStr);
    }
    
    let sec = parseDice(atk.danoSecundario);
    let forcaParceiro = parseInt(p.atributos ? p.atributos['força'] : 0) || 0;
    let modForca = (atk.proposito === 'Corpo a Corpo' || atk.proposito === 'Ataque a Distância (Arremesso)') ? forcaParceiro : 0;
    
    let danoFinal = somaDanoPrincipal + modForca + sec.total;

    Swal.fire({
        title: `${nomeAtaque}`,
        html: `
            <div style="text-align: center;">
                <div style="font-size: 1.2rem; color: #ccc;">Teste de Ataque: <strong style="font-size: 1.5rem; color: ${corAcerto};">${resultadoAtaque}</strong></div>
                <div style="font-size: 0.85rem; color: #888; margin-bottom: 15px;">${d20} + ${totalPericia} + ${bonusAtaque}</div>
                
                <hr style="border: 1px dashed #333; margin: 10px 0;">
                
                <div style="font-size: 1.2rem; color: #ccc;">Dano: <strong style="font-size: 1.5rem; color: #ffffff;">${danoFinal}</strong></div>
                <div style="font-size: 0.85rem; color: #888;">${rollsDano.join(' + ')} + ${modForca} + ${sec.total}</div>
            </div>
        `,
        background: '#111', color: '#fff', position: 'bottom-end', backdrop: false,
        showConfirmButton: false, showCloseButton: true, width: '400px', padding: '10px',
        customClass: { popup: 'popup-borda-vermelha' }
    });

    await registrarRolagemHistorico(`${nomeAtaque} (${p.nome})`, `Teste: ${d20} = ${resultadoAtaque} | Dano: ${danoFinal}`);
    await sortearRT();
}

window.salvarVidaParceiroDireto = async function(parceiroString, campo, novoValor, elementoOrigem) {
    let p = JSON.parse(decodeURIComponent(parceiroString));
    p[campo] = parseInt(novoValor) || 0;
    
    if (!elementoOrigem && window.event) {
        elementoOrigem = window.event.target;
    }

    let card = elementoOrigem ? elementoOrigem.closest('.parceiro-card') : null;

    if (card) {
        let pMax = parseInt(p.pv) || parseInt(p.pvMax) || 1;
        
        let inputVida = card.querySelector('.valores-centro .input-status');
        let inputTemp = card.querySelector('.box-temp-vida .input-status');
        
        let pAtual = campo === 'pvAtual' ? p.pvAtual : (parseInt(inputVida.value) || 0);
        let pTemp = campo === 'pvTemp' ? p.pvTemp : (parseInt(inputTemp.value) || 0);
        
        p.pvAtual = pAtual;
        p.pvTemp = pTemp;

        if (inputVida) inputVida.value = pAtual;
        if (inputTemp) inputTemp.value = pTemp;

        let pctVida = Math.max(0, Math.min(100, (pAtual / pMax) * 100));
        let barraVida = card.querySelector('.barra-vida');
        if (barraVida) {
            barraVida.style.background = `linear-gradient(90deg, #890000 ${pctVida}%, #1a1a1a ${pctVida}%)`;
        }

        let boxTemp = card.querySelector('.box-temp-vida');
        if (boxTemp) {
            if (pTemp > 0) boxTemp.classList.add('preenchido');
            else boxTemp.classList.remove('preenchido');
        }

        let novaString = encodeURIComponent(JSON.stringify(p));
        let elementosInterativos = card.querySelectorAll('[onclick*="ajustarPvAmigoDireto"], [onchange*="salvarVidaParceiroDireto"]');
        
        elementosInterativos.forEach(el => {
            if(el.hasAttribute('onclick')) {
                let oldOnclick = el.getAttribute('onclick');
                el.setAttribute('onclick', oldOnclick.replace(/'[^']*'/, `'${novaString}'`));
            }
            if(el.hasAttribute('onchange')) {
                let oldOnchange = el.getAttribute('onchange');
                el.setAttribute('onchange', oldOnchange.replace(/'[^']*'/, `'${novaString}'`));
            }
        });
    }

    try {
        const persoId = window.persoIdGlobal || document.getElementById('personagem-id')?.value || window.location.pathname.split('/').pop();
        await fetch(`/api/personagem/${persoId}/salvar-parceiro`, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(p)
        });
        
    } catch (error) {
        console.error("Erro ao salvar vida do parceiro:", error);
    }
};

window.ajustarPvAmigoDireto = function(parceiroString, delta, btn) {
    let card = btn.closest('.parceiro-card');
    let inputVida = card.querySelector('.valores-centro .input-status');
    let atual = parseInt(inputVida.value) || 0;
    
    let novoValor = atual + delta;
    
    salvarVidaParceiroDireto(parceiroString, 'pvAtual', novoValor, btn);
};

function abrirModalPericiasParceiro(parceiroJSON) {
    let p = JSON.parse(decodeURIComponent(parceiroJSON));
    let html = '<div style="display: flex; flex-direction: column; gap: 8px; max-height: 400px; overflow-y: auto;">';
    
    Object.keys(periciaParaAtributo).forEach(perNome => {
        let info = (p.pericias && p.pericias[perNome]) ? p.pericias[perNome] : { treinada: false, outros: 0 };
        let attr = info.atributo || periciaParaAtributo[perNome];
        let valorAttr = parseInt(p.atributos ? p.atributos[attr] : 0) || 0;
        let nivel = parseInt(p.nivelSalvo) || 1;
        let bonusTreino = info.treinada ? (nivel >= 15 ? 6 : (nivel >= 7 ? 4 : 2)) : 0;
        let outros = parseInt(info.outros) || 0;
        let total = Math.floor(nivel/2) + valorAttr + bonusTreino + outros;

        html += `
            <div style="display: flex; justify-content: space-between; align-items: center; background: #1a1a1a; padding: 10px; border-radius: 6px; border: 1px solid #333;">
                <div style="text-align: left;">
                    <div style="color: ${info.treinada ? '#890000' : '#fff'}; font-weight: bold; font-size: 0.9rem;">
                        ${perNome} <span style="color: #aaa; font-weight: normal;">(Total: ${total})</span>
                    </div>
                    <div style="font-size: 0.65rem; color: #777; margin-top:2px;">Atributo: ${valorAttr} | Nível/2: ${Math.floor(nivel/2)} | Treino: ${bonusTreino} | Bônus: ${outros}</div>
                </div>
                <div style="display:flex; gap: 5px;">
                    <button class="btn-editar-item" style="padding: 5px 8px; color: white;" onclick="editarPericiaParceiro('${encodeURIComponent(JSON.stringify(p))}', '${perNome}')"><i class="fa-solid fa-pen"></i></button>
                    <button class="btn-principal-add" style="padding: 5px 8px; margin:0;" onclick="rolarPericiaParceiro('${p.nome}', '${perNome}', ${total})"><i class="fa-solid fa-dice-d20"></i></button>
                </div>
            </div>
        `;
    });
    html += '</div>';

    Swal.fire({
        title: `Perícias (${p.nome})`, html: html,
        background: '#111', 
        color: '#fff', 
        width: '500px', 
        showConfirmButton: false, 
        allowOutsideClick: false,
        showCloseButton: true,
        showCancelButton: true, 
        cancelButtonText: 'Cancelar',
        customClass: { popup: 'popup-borda-vermelha' },
    });
}

function editarPericiaParceiro(parceiroJSON, perNome) {
    let p = JSON.parse(decodeURIComponent(parceiroJSON));
    let info = (p.pericias && p.pericias[perNome]) ? p.pericias[perNome] : { treinada: false, outros: 0 };
    
    Swal.fire({
        title: `Editar ${perNome}`,
        html: `
            <div style="text-align: left; display:flex; flex-direction:column; gap:15px;">
                <label style="color: #fff; display:flex; align-items:center; gap:10px;"><input type="checkbox" id="per-treinada" ${info.treinada ? 'checked' : ''} style="accent-color: #890000;"> Perícia Treinada?</label>                
                <div style="grid-column: span 2;">
                    <label style="${labelStyle}">Bônus</label>
                    <input type="number" id="per-outros" value="${info.outros || 0}" style="${inputStyle}">
                </div>
            </div>
        `,
        background: '#111', 
        color: '#fff', 
        allowOutsideClick: false,
        showCloseButton: true,
        showCancelButton: true, 
        confirmButtonColor: '#890000', 
        cancelButtonColor: '#333', 
        confirmButtonText: 'Salvar',
        cancelButtonText: 'Cancelar',
        customClass: { popup: 'popup-borda-vermelha' },
        preConfirm: () => {
            if (!p.pericias) p.pericias = {};
            p.pericias[perNome] = {
                atributo: periciaParaAtributo[perNome],
                treinada: document.getElementById('per-treinada').checked,
                outros: parseInt(document.getElementById('per-outros').value) || 0
            };
            salvarParceiroBanco(p);
        }
    });
}

function abrirModalAtaquesParceiro(parceiroJSON) {
    let p = JSON.parse(decodeURIComponent(parceiroJSON));
    let ataques = p.ataques || {};
    let html = '<div style="display: flex; flex-direction: column; gap: 10px; max-height:400px; overflow-y:auto;">';
    
    if(Object.keys(ataques).length === 0) {
        html += '<p style="color:#aaa; font-style:italic;">Nenhum ataque cadastrado.</p>';
    } else {
        Object.keys(ataques).forEach(atkNome => {
            let atk = ataques[atkNome];
            let stringParc = encodeURIComponent(JSON.stringify(p));
            html += `
                <div style="display: flex; justify-content: space-between; align-items: center; background: #1a1a1a; padding: 10px; border-radius: 6px; border: 1px solid #333;">
                    <div style="text-align: left; flex: 1;">
                        <div style="color: #fff; font-weight: bold; font-size: 0.95rem;">${atkNome.toUpperCase()}</div>
                        <div style="font-size: 0.75rem; color: #aaa;">Dano: ${atk.dano} ${atk.danoSecundario ? '+ '+atk.danoSecundario : ''} | Crítico: ${atk.margemAmeaca}/x${atk.multiplicador}</div>
                        <div style="font-size: 0.65rem; color: #888;">${atk.proposito} • ${atk.alcance} (${atk.tipoDano})</div>
                        <div style="display: flex; gap: 5px; margin-top: 5px;">
                            <button class="btn-editar-item" style="padding: 5px 8px;" onclick="abrirFormularioAtaqueParceiro('${stringParc}', '${atkNome}')">Editar</button>
                            <button class="btn-excluir-item" style="padding: 5px 8px;" onclick="excluirAtaqueParceiro('${stringParc}', '${atkNome}')">Excluir</button>
                        </div>
                    </div>
                    <div style="display: ; gap: 5px;">
                        <button class="btn-principal-add" style="padding: 5px 8px; margin:0;" onclick="rolarAtaqueParceiro('${stringParc}', '${atkNome}')"><i class="fa-solid fa-dice-d20"></i></button>
                    </div>
                </div>
            `;
        });
    }
    html += '</div>';

    Swal.fire({
        title: `Ataques (${p.nome})`, html: html,
        background: '#111', 
        color: '#fff', 
        width: '600px',
        showCancelButton: true, 
        cancelButtonText: 'Fechar', 
        cancelButtonColor: '#333',
        confirmButtonText: 'Novo Ataque', 
        confirmButtonColor: '#890000',
        customClass: { popup: 'popup-borda-vermelha' },
    }).then((res) => {
        if (res.isConfirmed) abrirFormularioAtaqueParceiro(encodeURIComponent(JSON.stringify(p)), null);
    });
}

function abrirFormularioAtaqueParceiro(parceiroJSON, atkNomeEdit) {
    let p = JSON.parse(decodeURIComponent(parceiroJSON));
    let atk = (atkNomeEdit && p.ataques) ? p.ataques[atkNomeEdit] : {};
    
    let optionsPropósito = mapOptions(tiposPropósitos, p.proposito);
    let optionsAlcance = mapOptions(tiposAlcances, p.alcance);

    Swal.fire({
        title: atkNomeEdit ? 'Editar Ataque' : 'Novo Ataque',
        html: `
            <div style="display: grid; grid-template-columns: 1fr 1fr; gap: 15px; text-align: left; font-size: 0.85rem;">
                <div style="grid-column: span 2;">
                    <label style="${labelStyle}">Nome</label>
                    <input id="atk-nome" value="${atk.nome || ''}" style="${inputStyle}" placeholder="Ex: Garras">
                </div>    
                <div>
                    <label style="${labelStyle}">Dano (Multiplicável)</label>
                    <input id="atk-dano" value="${atk.dano || ''}" style="${inputStyle}" placeholder="Ex: 1d12">
                </div>  
                <div>
                    <label style="${labelStyle}">Dano Secundário (Não Multiplicável)</label>
                    <input id="atk-danoSec" value="${atk.danoSecundario || ''}" style="${inputStyle}" placeholder="Ex: 1d4">
                </div>  
                <div>
                    <label style="${labelStyle}">Margem de Ameaça</label>
                    <input id="atk-margem" value="${atk.margemAmeaca || 20}" style="${inputStyle}" placeholder="Ex: 20">
                </div>  
                <div>
                    <label style="${labelStyle}">Multiplicador</label>
                    <input id="atk-mult" value="${atk.multiplicador || 2}" style="${inputStyle}" placeholder="Ex: 2">
                </div>  
                
                <div>
                    <label style="${labelStyle}">Propósito</label>
                    <select id="atk-proposito" style="${inputStyle}">${optionsPropósito}</select>
                </div>  
                
                <div>
                    <label style="${labelStyle}">Alcance</label>
                    <select id="atk-alcance" style="${inputStyle}">${optionsAlcance}</select>
                </div>  
                
                <div>
                    <label style="${labelStyle}">Tipo de Dano</label>
                    <input id="atk-tipo" value="${atk.tipoDano || ''}" style="${inputStyle}" placeholder="Ex: Corte">
                </div>  
                <div>
                    <label style="${labelStyle}">Bônus no Teste</label>
                    <input id="atk-bonus" value="${atk.bonus || 0}" style="${inputStyle}" placeholder="Ex: 2">
                </div>  
            </div>
        `,
        background: '#111', 
        color: '#fff', 
        width: '800px',
        showCancelButton: true, 
        confirmButtonColor: '#890000', 
        cancelButtonColor: '#333',
        customClass: { popup: 'popup-borda-vermelha' },
        preConfirm: () => {
            let nome = document.getElementById('atk-nome').value.trim();
            if (!nome) return Swal.showValidationMessage('O nome do ataque é obrigatório');
            
            if (!p.ataques) p.ataques = {};
            if (atkNomeEdit && atkNomeEdit !== nome) delete p.ataques[atkNomeEdit]; 
            
            p.ataques[nome] = {
                nome: nome,
                dano: document.getElementById('atk-dano').value,
                danoSecundario: document.getElementById('atk-danoSec').value,
                margemAmeaca: parseInt(document.getElementById('atk-margem').value) || 20,
                multiplicador: parseInt(document.getElementById('atk-mult').value) || 2,
                proposito: document.getElementById('atk-proposito').value,
                alcance: document.getElementById('atk-alcance').value,
                tipoDano: document.getElementById('atk-tipo').value,
                bonus: parseInt(document.getElementById('atk-bonus').value) || 0,
            };
            salvarParceiroBanco(p);
        }
    });
}

function excluirAtaqueParceiro(parceiroJSON, atkNome) {
    let p = JSON.parse(decodeURIComponent(parceiroJSON));
    Swal.fire({
        title: 'Excluir Ataque?', 
        text: `Deletar ${atkNome}?`, 
        icon: 'warning',
        showCancelButton: true, 
        confirmButtonColor: '#890000', 
        cancelButtonColor: '#333', 
        background: '#111', 
        color: '#fff',
        customClass: { popup: 'popup-borda-vermelha' },
    }).then((res) => {
        if (res.isConfirmed) {
            delete p.ataques[atkNome];
            salvarParceiroBanco(p);
        }
    });
}

window.validarPericiasAmigo = function(chk) {
    let checkeds = document.querySelectorAll('.chk-amigo-pericia:checked');
    if (checkeds.length > 3) {
        chk.checked = false;
    }
};

let quillParceiro;

function obterNivelEfetivoAmigo(tipoCalculo) {
    const nivelPersonagem = parseInt(document.getElementById('texto-nivel-estatico')?.innerText) || 1;
    if (tipoCalculo === 'Nível do Personagem') return nivelPersonagem;

    const nivelClassePrincipal = parseInt(document.getElementById('input-nivel')?.value) || 1;
    const classe = (document.getElementById('hidden-classe-nome')?.value || '').trim().toLowerCase();
    if (classe === 'treinador') return nivelClassePrincipal;

    const multis = Array.isArray(window.multiclassesData) ? window.multiclassesData : [];
    const treinador = multis.find(m => (m.classe || '').toString().trim().toLowerCase() === 'treinador');
    if (treinador) return parseInt(treinador.nivel) || 1;

    return nivelClassePrincipal;
}

function abrirModalParceiro(idAtual = null, parceiroJSON = null) {
    let p = parceiroJSON ? JSON.parse(decodeURIComponent(parceiroJSON)) : { tipo: 'Adepto', nivel: 'Iniciante' };
    let isEditando = !!idAtual;

    let optionsNiveis = mapOptions(nivelParceiro, p.nivel);
    let optionsTipos = mapOptions(tipoParceiro, p.tipo);
    let optionsMontarias = mapOptions(tipoMontaria, p.montaria);
    let optionsCapangas = mapOptions(tipoCapanga, p.capanga);
    let optionsTipoAmigo = mapOptions(tiposMelhorAmigo, p.tipoAmigo || 'Animal');
    let optionsTamanhoAmigo = mapOptions(tamanhosMelhorAmigo, p.tamanho || 'Pequeno');
    let optionsTipoNivel = mapOptions(tiposNivelPersonagem, p.tipoCalculoNivel || 'Nível do Treinador ou classe principal');

    let periciasHTML = LISTA_PERICIAS.map(per => 
        `<label style="color:#fff; font-size:12px; display:flex; gap:5px;"><input type="checkbox" class="chk-amigo-pericia" value="${per}" onchange="validarPericiasAmigo(this)" style="accent-color: #890000;"> ${per}</label>`
    ).join('');

    let swalHtml = `
        <div style="display: grid; grid-template-columns: 1fr 1fr; gap: 15px; text-align: left; font-size: 0.85rem;">
            
            <div style="grid-column: span 2;">
                <label style="color: #aaa; text-transform: uppercase;">Nome</label>
                <input id="parc-nome" value="${p.nome || idAtual || ''}" style="${inputStyle}" placeholder="Ex: Nilbog, o Goblin Inventor">
            </div>

            <div ${isEditando ? 'style="grid-column: span 2;"' : ''}>
                <label style="${labelStyle}">Nível</label>
                <select id="parc-nivel" style="${inputStyle}">
                    ${optionsNiveis}
                </select>
            </div>

            ${!isEditando ? `
            <div>
                <label style="${labelStyle}">Tipo de Parceiro</label>
                <select id="parc-tipo" style="${inputStyle}">${optionsTipos}</select>
            </div>
            <div id="div-montaria" style="display: none; grid-column: span 2;">
                <label style="${labelStyle}">Animal da Montaria</label>
                <select id="parc-montaria" style="${inputStyle}">${optionsMontarias}</select>
            </div>
            <div id="div-capanga" style="display: none; grid-column: span 2;">
                <label style="${labelStyle}">Tipo dos Capangas</label>
                <select id="parc-capanga" style="${inputStyle}">${optionsCapangas}</select>
            </div>
            
            <div style="display: flex; align-items: flex-end; padding-bottom: 5px; grid-column: span 2;">
                <label style="${labelStyle} display: flex; align-items: center; gap: 8px; cursor: pointer; color: #ff4d4d; font-weight: bold;">
                    <input type="checkbox" id="parc-is-amigo" ${p.melhorAmigo ? 'checked' : ''} style="transform: scale(1.3); accent-color: #890000;">
                    É Melhor Amigo?
                </label>
            </div>

            <div id="div-amigo-criacao" style="display: none; grid-column: span 2; padding-top: 15px;">
                <h4 style="color: #aaa; margin:0 0 15px 0; font-size: 0.9rem; text-transform: uppercase;">Ficha do Melhor Amigo</h4>
                
                <div style="display: grid; grid-template-columns: 1fr 1fr; gap: 10px; margin-bottom: 15px;">
                    <div>
                        <label style="${labelStyle}">Tipo do Melhor Amigo</label>
                        <select id="amigo-tipo" style="${inputStyle}">${optionsTipoAmigo}</select>
                    </div>
                    <div>
                        <label style="${labelStyle}">Tamanho</label>
                        <select id="amigo-tamanho-criacao" style="${inputStyle}">${optionsTamanhoAmigo}</select>
                    </div>
                    <div style="grid-column: span 2;">
                        <label style="${labelStyle}">Nível para Cálculo</label>
                        <select id="amigo-tipo-nivel-criacao" style="${inputStyle}">${optionsTipoNivel}</select>
                    </div>
                </div>

                <label style="${labelStyle}">Perícias Treinadas (Máx 3): <span id="lbl-animal-bonus" style="color:#ff4d4d; font-size: 11px; display:none; text-transform:none;"><br>Bônus de Animal: Percepção e +Sobrevivência</span></label>
                <div style="height: 120px; overflow-y: auto; background: #222; border: 1px solid #444; padding: 10px; border-radius: 4px; display: grid; grid-template-columns: 1fr 1fr; gap: 8px; margin-top:5px;">
                    ${periciasHTML}
                </div>
            </div>
            ` : ''}

            ${isEditando ? `
            <div id="div-amigo-edicao" style="display: ${p.melhorAmigo ? 'block' : 'none'}; grid-column: span 2; padding-top: 15px;">
                <h4 style="color: #aaa; margin:0 0 15px 0; font-size: 0.9rem; text-transform: uppercase;">Ficha do Melhor Amigo</h4>
                
                <div style="display: grid; grid-template-columns: 1fr 1fr; gap: 10px; margin-bottom: 15px;">
                    <div>
                        <label style="${labelStyle}">Tamanho</label>
                        <select id="amigo-tamanho-edicao" style="${inputStyle}">${optionsTamanhoAmigo}</select>
                    </div>
                    <div>
                        <label style="${labelStyle}">Nível para Cálculo</label>
                        <select id="amigo-tipo-nivel-edicao" style="${inputStyle}">${optionsTipoNivel}</select>
                    </div>
                    <div>
                        <label style="${labelStyle}">Bônus na Defesa</label>
                        <input type="number" id="amigo-bonus-def" style="${inputStyle}" value="${p.bonusDefesa || 0}">
                        <small id="amigo-def-preview" style="color: #aaa;"></small>
                    </div>
                    <div style="flex: 1;">
                        <label style="${labelStyle}">Deslocamento</label>
                        <input type="text" id="amigo-desl" style="${inputStyle}" value="${p.deslocamento || '12m'}">
                    </div>
                </div>

                <div style="display: flex; gap: 10px; margin-bottom: 10px;">
                    <div style="flex: 1;"><label style="${labelStyle}">FOR</label><input type="number" id="amigo-for" class="amigo-attr" style="${inputStyle}" value="${p.atributos?.força ?? 1}"></div>
                    <div style="flex: 1;"><label style="${labelStyle}">DES</label><input type="number" id="amigo-des" class="amigo-attr" style="${inputStyle}" value="${p.atributos?.destreza ?? 1}"></div>
                    <div style="flex: 1;"><label style="${labelStyle}">CON</label><input type="number" id="amigo-con" class="amigo-attr" style="${inputStyle}" value="${p.atributos?.constituição ?? 1}"></div>
                    <div style="flex: 1;"><label style="${labelStyle}">INT</label><input type="number" id="amigo-int" class="amigo-attr" style="${inputStyle}" value="${p.atributos?.inteligência ?? -4}"></div>
                    <div style="flex: 1;"><label style="${labelStyle}">SAB</label><input type="number" id="amigo-sab" class="amigo-attr" style="${inputStyle}" value="${p.atributos?.sabedoria ?? 1}"></div>
                    <div style="flex: 1;"><label style="${labelStyle}">CAR</label><input type="number" id="amigo-car" class="amigo-attr" style="${inputStyle}" value="${p.atributos?.carisma ?? 0}"></div>
                </div>
            </div>

            <div style="grid-column: span 2;">
                <label style="${labelStyle}">Descrição</label>
                <div class="info-rich-group">
                    <div id="parc-desc" style="color: #fff; min-height: 80px;"></div>
                </div>
            </div>
            ` : ''}
        </div>
    `;

    Swal.fire({
        title: isEditando ? 'Editar Parceiro' : 'Novo Parceiro',
        width: '800px',
        html: swalHtml,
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
            if (isEditando) {
                quillParceiro = new Quill('#parc-desc', {
                    theme: 'snow',
                    modules: { toolbar: [['bold', 'italic', 'underline', 'strike'], [{ 'list': 'bullet' }], ['clean']] }
                });
                quillParceiro.root.innerHTML = p.descricao || '';

                if (p.melhorAmigo) {
                    const atualizarDefPreview = () => {
                        const nEfetivo = obterNivelEfetivoAmigo(document.getElementById('amigo-tipo-nivel-edicao').value);
                        const d = parseInt(document.getElementById('amigo-des').value) || 0;
                        const bonus = parseInt(document.getElementById('amigo-bonus-def').value) || 0;
                        const car = parseInt(document.getElementById('span-attr-carisma')?.innerText) || 0;
                        document.getElementById('amigo-def-preview').innerText =
                            `Defesa: ${10 + d + car + Math.floor(nEfetivo / 2) + bonus}`;
                    };

                    ['amigo-des', 'amigo-bonus-def'].forEach(id =>
                        document.getElementById(id).addEventListener('input', atualizarDefPreview));
                    document.getElementById('amigo-tipo-nivel-edicao').addEventListener('change', atualizarDefPreview);
                    atualizarDefPreview();
                }
            } else {
                const tipoSelect = document.getElementById('parc-tipo');
                const montariaDiv = document.getElementById('div-montaria');
                const capangaDiv = document.getElementById('div-capanga');
                const checkAmigo = document.getElementById('parc-is-amigo');
                const divAmigoCriacao = document.getElementById('div-amigo-criacao');
                const amigoTipoSelect = document.getElementById('amigo-tipo');
                const lblAnimalBonus = document.getElementById('lbl-animal-bonus');

                function atualizarVisibilidadeCriacao() {
                    let t = tipoSelect.value;
                    montariaDiv.style.display = t === 'Montaria' ? 'block' : 'none';
                    capangaDiv.style.display = t === 'Capanga' ? 'block' : 'none';
                    divAmigoCriacao.style.display = checkAmigo.checked ? 'block' : 'none';
                    lblAnimalBonus.style.display = amigoTipoSelect.value === 'Animal' ? 'inline' : 'none';
                }

                tipoSelect.addEventListener('change', atualizarVisibilidadeCriacao);
                checkAmigo.addEventListener('change', atualizarVisibilidadeCriacao);
                amigoTipoSelect.addEventListener('change', atualizarVisibilidadeCriacao);
                atualizarVisibilidadeCriacao();
            }
        },
        preConfirm: () => {
            const nome = document.getElementById('parc-nome').value.trim();
            if (!nome) return Swal.showValidationMessage('O nome é obrigatório.');

            const isAmigo = isEditando ? p.melhorAmigo : document.getElementById('parc-is-amigo').checked;
            const tipoSelecionado = isEditando ? p.tipo : document.getElementById('parc-tipo').value;

            let descricaoFinal = "";
            if (!isEditando) {
                if (tipoSelecionado === 'Montaria') {
                    descricaoFinal = descMontaria[document.getElementById('parc-montaria').value] || "";
                } else if (tipoSelecionado === 'Capanga') {
                    descricaoFinal = descCapanga[document.getElementById('parc-capanga').value] || "";
                } else if (tipoSelecionado === 'Outros') {
                    descricaoFinal = "";
                } else {
                    descricaoFinal = descParceiro[tipoSelecionado] || "";
                }
            } else {
                descricaoFinal = quillParceiro.root.innerHTML;
            }

            let deslocamentoFinal = (isEditando && isAmigo) ? document.getElementById('amigo-desl').value.trim() : (p.deslocamento || '12m');
            if (deslocamentoFinal && !deslocamentoFinal.toLowerCase().endsWith('m')) {
                deslocamentoFinal += "m";
            }

            let payload = {
                id: idAtual || nome,
                nome: nome,
                nivel: document.getElementById('parc-nivel').value,
                deslocamento: deslocamentoFinal,
                tipo: tipoSelecionado,
                melhorAmigo: isAmigo,
                descricao: descricaoFinal
            };

            if (!isEditando) {
                if (tipoSelecionado === 'Montaria') payload.montaria = document.getElementById('parc-montaria').value;
                if (tipoSelecionado === 'Capanga') payload.capanga = document.getElementById('parc-capanga').value;
            } else {
                if (p.montaria) payload.montaria = p.montaria;
                if (p.capanga) payload.capanga = p.capanga;
            }

            if (isAmigo) {
                let periciasParaSalvar = {};
                let tipoAmigoSel = isEditando ? p.tipoAmigo : document.getElementById('amigo-tipo').value;

                if (isEditando && p.pericias) {
                    periciasParaSalvar = p.pericias;
                } else {
                    let marcadas = Array.from(document.querySelectorAll('.chk-amigo-pericia:checked')).map(el => el.value);
                    if (tipoAmigoSel === 'Animal') {
                        if (!marcadas.includes("PERCEPÇÃO")) marcadas.push("PERCEPÇÃO");
                        if (!marcadas.includes("SOBREVIVÊNCIA")) marcadas.push("SOBREVIVÊNCIA");
                    }
                    marcadas.forEach(nomePer => {
                        periciasParaSalvar[nomePer] = {
                            atributo: periciaParaAtributo[nomePer] || 'força',
                            outros: 0,
                            treinada: true
                        };
                    });
                }

                let attrs = {};
                if (isEditando) {
                    attrs = {
                        "força": parseInt(document.getElementById('amigo-for').value) || 0,
                        "destreza": parseInt(document.getElementById('amigo-des').value) || 0,
                        "constituição": parseInt(document.getElementById('amigo-con').value) || 0,
                        "inteligência": parseInt(document.getElementById('amigo-int').value) || 0,
                        "sabedoria": parseInt(document.getElementById('amigo-sab').value) || 0,
                        "carisma": parseInt(document.getElementById('amigo-car').value) || 0,
                    };
                } else {
                    let f = 1, d = 1, c = 1, i = -4, s = 1, car = 0;
                    if (tipoAmigoSel === 'Animal') { f+=1; d+=1; s+=1; }
                    else if (tipoAmigoSel === 'Construto') { c+=2; }
                    else if (tipoAmigoSel === 'Espírito') { s+=1; car+=1; }
                    else if (tipoAmigoSel === 'Monstro') { f+=1; d+=1; }
                    else if (tipoAmigoSel === 'Morto-Vivo') { c+=2; }
                    attrs = { "força": f, "destreza": d, "constituição": c, "inteligência": i, "sabedoria": s, "carisma": car };
                }

                let tipoCalculoNivel = isEditando ? document.getElementById('amigo-tipo-nivel-edicao').value : document.getElementById('amigo-tipo-nivel-criacao').value;
                let nEfetivo = obterNivelEfetivoAmigo(tipoCalculoNivel);

                const pvBase = (con, n) => (16 + con) + ((4 + con) * (n - 1));
                let novoPvMax, pvAtualSalvar;

                if (isEditando) {
                    const conAntiga = p.atributos?.constituição ?? 1;
                    const nAntigo = p.nivelSalvo || 1;
                    const baseAntiga = pvBase(conAntiga, nAntigo);
                    const bonusManualPv = (p.pvMax ?? baseAntiga) - baseAntiga;

                    novoPvMax = pvBase(attrs.constituição, nEfetivo) + bonusManualPv;
                    const dano = Math.max(0, (p.pvMax ?? novoPvMax) - (p.pvAtual ?? p.pvMax ?? novoPvMax));
                    pvAtualSalvar = Math.max(0, novoPvMax - dano);
                } else {
                    novoPvMax = pvBase(attrs.constituição, nEfetivo);
                    pvAtualSalvar = novoPvMax;
                }

                let carDonoEl = document.getElementById('span-attr-carisma');
                let carismaPersonagem = carDonoEl ? (parseInt(carDonoEl.innerText) || 0) : 0;

                let bonusDef = isEditando ? (parseInt(document.getElementById('amigo-bonus-def').value) || 0) : 0;
                let defCalc = 10 + attrs.destreza + carismaPersonagem + Math.floor(nEfetivo / 2) + bonusDef;

                let tamanho = isEditando ? document.getElementById('amigo-tamanho-edicao').value : document.getElementById('amigo-tamanho-criacao').value;

                Object.assign(payload, {
                    tipoCalculoNivel: tipoCalculoNivel,
                    tipoAmigo: tipoAmigoSel,
                    tamanho: tamanho,
                    defesa: String(defCalc),
                    bonusDefesa: bonusDef,
                    pvMax: novoPvMax,
                    pvAtual: pvAtualSalvar,
                    pvTemp: p.pvTemp || 0,
                    nivelSalvo: nEfetivo,
                    carismaPersonagem: carismaPersonagem,
                    atributos: attrs,
                    pericias: periciasParaSalvar,
                    ataques: p.ataques || {}
                });
            }

            return payload;
        }
    }).then((result) => {
        if (result.isConfirmed) {
            salvarParceiroBanco(result.value);
        }
    });
}

function renderizarParceiros(parceirosMap) {
    const container = document.getElementById('lista-parceiros-container');
    if (!container) return;

    container.innerHTML = ''; 

    if (!parceirosMap || Object.keys(parceirosMap).length === 0) {
        container.innerHTML = `<div style="text-align: center; padding: 20px; color: #888; font-style: italic;">Nenhum parceiro criado.</div>`;
        return;
    }

    const parceirosOrdenados = Object.values(parceirosMap).sort((a, b) => {
        if (a.melhorAmigo && !b.melhorAmigo) return -1;
        if (!a.melhorAmigo && b.melhorAmigo) return 1;
        return 0;
    });

    let gridHTML = `<div style="display: flex; flex-wrap: wrap; gap: 10px; justify-content: center; padding: 10px;">`;

    parceirosOrdenados.forEach(p => {
        const idParceiro = p.id || p.nome;
        const parceiroString = encodeURIComponent(JSON.stringify(p));
        
        let tipoParaExibir = '';
        if (p.melhorAmigo) tipoParaExibir = `Melhor Amigo ${p.tipo || ''}`;
        else if (p.tipo === 'Montaria') tipoParaExibir = p.montaria || 'Montaria';
        else if (p.tipo === 'Capanga') tipoParaExibir = p.capanga || 'Capanga';
        else tipoParaExibir = p.tipo || '';

        gridHTML += `
            <div class="parceiro-card" data-nome="${p.nome.toLowerCase()}" style="
                width: ${p.melhorAmigo ? '100%' : '190px'};
                background-color: #890000;
                border-radius: 10px;
                border: 1px solid rgba(255,255,255,0.24);
                padding: 10px;
                color: #fff;
                box-shadow: 0px 2px 4px rgba(0,0,0,0.26);
                display: flex;
                flex-direction: column;
                position: relative;
                cursor: pointer;
            " onclick="abrirModalParceiro('${idParceiro}', '${parceiroString}')">
                
                <div style="text-align: center;">
                    <span style="color: rgba(255,255,255,0.7); font-size: 9px; letter-spacing: 0.5px; text-transform: uppercase;">
                        ${tipoParaExibir} ${p.nivel || ''}
                    </span>
                    <h3 style="margin: 0 0 10px 0; font-size: 16px; font-weight: bold; text-transform: uppercase;">
                        ${p.nome}
                    </h3>
                </div>

                <hr style="border: 0; border-top: 1px solid rgba(255,255,255,0.5); margin: 5px 0 10px 0;">
                
                <div style="flex-grow: 1; text-align: center; font-size: 12px; overflow: hidden; display: -webkit-box; -webkit-line-clamp: 4; -webkit-box-orient: vertical;">
                    ${p.descricao || ''}
                </div>

                <button onclick="event.stopPropagation(); excluirParceiro('${idParceiro}')" style="
                    position: absolute;
                    bottom: 5px;
                    right: 5px;
                    background: none;
                    border: none;
                    color: rgba(255,255,255,0.7);
                    cursor: pointer;
                ">
                    <i class="fas fa-trash"></i>
                </button>
            </div>
        `;
    });

    gridHTML += `</div>`;
    container.innerHTML = gridHTML;
}

function salvarParceiroBanco(parceiroData) {

    fetch(`/api/personagem/${window.persoIdGlobal}/salvar-parceiro`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(parceiroData)
    })
    .then(res => res.json())
    .then(data => {
        if (data.sucesso) {
            Swal.fire({
                icon: 'success',
                title: 'Parceiro Salvo!',
                background: '#111', color: '#fff',
                customClass: { popup: 'popup-borda-vermelha' },
                timer: 1500, showConfirmButton: false
            }).then(() => recarregarAbaDinamicamente('aba-parceiros'));
        } else {
            Swal.fire('Erro', data.erro || 'Não foi possível salvar o parceiro.', 'error');
        }
    })
    .catch(err => {
        console.error(err);
        Swal.fire('Erro', 'Ocorreu um problema ao conectar com o servidor.', 'error');
    });
}

function excluirParceiro(idParceiro) {
    Swal.fire({
        title: 'Tem certeza?',
        text: "Você não poderá reverter isso!",
        icon: 'warning',
        background: '#111', color: '#fff',
        showCancelButton: true,
        confirmButtonColor: '#890000',
        cancelButtonColor: '#333',
        customClass: { popup: 'popup-borda-vermelha' },
        confirmButtonText: 'Sim, excluir!'
    }).then((result) => {
        if (result.isConfirmed) {
            fetch(`/api/personagem/${window.persoIdGlobal}/excluir-parceiro`, {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ idParceiro: idParceiro })
            })
            .then(res => res.json())
            .then(data => {
                if (data.sucesso) {
                    Swal.fire({
                        icon: 'success',
                        title: 'Excluído!',
                        background: '#111', color: '#fff',
                        showConfirmButton: false, timer: 1500,
                        customClass: { popup: 'popup-borda-vermelha' }
                    }).then(() => recarregarAbaDinamicamente('aba-parceiros'));
                } else {
                    Swal.fire('Erro', data.erro || 'Não foi possível excluir.', 'error');
                }
            })
            .catch(err => console.error(err));
        }
    });
}

function abrirModal() {
    document.getElementById('modal-molduras').style.display = 'flex';
}

function fecharModal() {
    document.getElementById('modal-molduras').style.display = 'none';
}

async function selecionarMoldura(m) {
    document.getElementById('moldura-preview').src = '/' + m;
    document.getElementById('input-moldura').value = m;
    fecharModal();

    const pathParts = window.location.pathname.split('/');
    const persoId = pathParts[pathParts.length - 1] || pathParts[pathParts.length - 2];

    try {
        const response = await fetch(`/personagem/${persoId}/atualizar-multiplos`, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify({
                campos: {
                    moldura: m
                }
            })
        });

        const data = await response.json();

        if (response.ok && data.status === 'sucesso') {
            console.log('Moldura atualizada com sucesso!');
        } else {
            console.error('Erro ao salvar moldura:', data.erro);
        }
    } catch (error) {
        console.error('Falha na requisição ao atualizar moldura:', error);
    }
}

function mudarAba(evt, nomeAba) {
    let contents = document.getElementsByClassName("tab-content-modal");
    for (let i = 0; i < contents.length; i++) {
        contents[i].classList.remove("active");
    }
    let tabs = document.getElementsByClassName("tab-btn-modal");
    for (let i = 0; i < tabs.length; i++) {
        tabs[i].classList.remove("active");
    }
    document.getElementById(nomeAba).classList.add("active");
    evt.currentTarget.classList.add("active");
}

window.onclick = function(event) {
    let modalMolduras = document.getElementById('modal-molduras');
    let modalTitulo = document.getElementById('modal-titulo-principal');
    let modalTituloSlot = document.getElementById('modal-titulos-slot');

    if (event.target == modalMolduras) fecharModal();
    if (event.target == modalTitulo) fecharModalTitulo();
    if (event.target == modalTituloSlot) fecharModalTituloSlot();
}

async function fazerUploadFoto(event) {
    const file = event.target.files[0];
    if (!file) return;

    const pathParts = window.location.pathname.split('/');
    const persoId = pathParts[pathParts.length - 1] || pathParts[pathParts.length - 2];

    const formData = new FormData();
    formData.append('foto', file);

    const btn = document.querySelector('.btn-longo-alterar-foto');
    const textoOriginal = btn.innerHTML;

    try {
        btn.innerHTML = '<i class="fa-solid fa-spinner fa-spin"></i> ENVIANDO...';
        btn.disabled = true;

        const response = await fetch(`/api/personagem/${persoId}/upload-foto`, {
            method: 'POST',
            body: formData
        });

        const data = await response.json();

        if (response.ok && data.status === 'sucesso') {
            let img = document.querySelector('.perso-image');
            if (img) {
                img.src = data.url;
            } else {
                const avatarWrapper = document.querySelector('.avatar-wrapper');
                const iconePlaceholder = avatarWrapper.querySelector('.perso-avatar');
                if (iconePlaceholder) iconePlaceholder.remove();

                const novaImg = document.createElement('img');
                novaImg.src = data.url;
                novaImg.className = 'perso-image';
                avatarWrapper.insertBefore(novaImg, avatarWrapper.firstChild);
            }
            fecharModal();
        } else {
            alert(data.mensagem || "Erro ao atualizar a foto do personagem.");
        }
    } catch (error) {
        console.error("Erro na requisição de upload:", error);
        alert("Ocorreu um erro ao tentar conectar ao servidor.");
    } finally {
        event.target.value = '';
        btn.innerHTML = textoOriginal;
        btn.disabled = false;
    }
}

function obterDadosLivroOficial(tipo) {
    const lista = [];

    if (tipo === 'Magia') {
        if (typeof magiasRPG !== 'undefined') {
            Object.entries(magiasRPG).forEach(([nome, dados]) => {
                lista.push({
                    id_doc: `livro-magia-${nome}`,
                    nome,
                    tipo: 'Magia',
                    origem: 'livro',
                    ...dados
                });
            });
        }
    } 
    else if (tipo === 'Item') {
        if (typeof itensRPG !== 'undefined') {
            Object.entries(itensRPG).forEach(([nome, dados]) => {
                lista.push({
                    id_doc: `livro-item-${nome}`,
                    nome,
                    tipo: 'Item',
                    origem: 'livro',
                    ...dados
                });
            });
        }
    } 
    else if (tipo === 'Habilidade') {
        const origensHabilidades = [
            { fonte: typeof poderesRPG !== 'undefined' ? poderesRPG : {}, tag: 'Poder Geral' },
            { fonte: typeof poderesClassesRPG !== 'undefined' ? poderesClassesRPG : {}, tag: 'Poder de Classe' },
            { fonte: typeof habilidadesClassesRPG !== 'undefined' ? habilidadesClassesRPG : {}, tag: 'Habilidade de Classe' },
            { fonte: typeof poderesRacasRPG !== 'undefined' ? poderesRacasRPG : {}, tag: 'Poder Racial' },
            { fonte: typeof complicacoesRPG !== 'undefined' ? complicacoesRPG : {}, tag: 'Complicação' }
        ];

        origensHabilidades.forEach(({ fonte, tag }) => {
            Object.entries(fonte).forEach(([nome, dados]) => {
                const descricao = typeof dados === 'string' ? dados : (dados.descricao || '');
                lista.push({
                    id_doc: `livro-hab-${nome}`,
                    nome,
                    tipo: 'Habilidade',
                    tag: dados.tag || tag,
                    descricao,
                    origem: 'livro',
                    ...(typeof dados === 'object' ? dados : {})
                });
            });
        });
    }

    return lista;
}

window.filtrarItensLivroModal = function() {
    const termo = document.getElementById('input-filtro-livro').value.toLowerCase();
    const cards = document.querySelectorAll('#container-livro-modal .hb-card');

    cards.forEach(card => {
        const texto = card.innerText.toLowerCase();
        card.style.display = texto.includes(termo) ? 'block' : 'none';
    });
};

window.adicionarItemNaFicha = async function(idItem, origem = 'oficial', fonteHomebrew = 'usuario') {
  let item = null;

  if (origem === 'oficial') {
    item = (window.livroOficialGlobais || []).find(i => i.id_doc === idItem || i.id === idItem);
  } else {
    const lista = fonteHomebrew === 'usuario' ? window.hbsUsuarioGlobais : window.hbsCampanhaGlobais;
    item = (lista || []).find(i => i.id_doc === idItem || i.id === idItem);
  }

  if (!item) {
    Swal.fire({
      title: 'Erro',
      text: 'Não foi possível localizar os dados deste elemento.',
      icon: 'error',
      background: '#111',
      color: '#fff',
      customClass: { popup: 'popup-borda-vermelha' }
    });
    return;
  }

  const persoId = document.getElementById('personagem-id')?.value || window.location.pathname.split('/').pop();
  let atualizacoes = {};

  try {
    Swal.close();

    if (['_gavetas', 'atributoChaveInfo'].includes(item.nome)) {
        Swal.fire({ icon: 'warning', title: 'Esse nome é reservado.', background: '#111', color: '#fff', customClass: { popup: 'popup-borda-vermelha' } });
        return;
    }

    if (item.tipo === 'Magia') {
      atualizacoes[cam('magia', item.nome)] = item;

      await fetch(`/personagem/${persoId}/atualizar-multiplos`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ campos: atualizacoes })
      });
      await recarregarAbaDinamicamente('aba-magias');
    } 
    else if (item.tipo === 'Habilidade' || !item.tipo) { 
      atualizacoes[cam('habilidades', item.nome)] = {
        descricao: item.descricao || '',
        tag: item.tag || item.classe || 'Outros'
      };

      await fetch(`/personagem/${persoId}/atualizar-multiplos`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ campos: atualizacoes })
      });
      await recarregarAbaDinamicamente('aba-habilidades');
    } 
    else if (item.tipo === 'Item') {
      let tipoInventario = item.categoria || 'Gerais';
      let categoriaSub = item.categoria;

      if (tipoInventario === 'Armas') categoriaSub = item.categoriaArma || 'Arma Simples';
      if (tipoInventario === 'Armaduras') categoriaSub = item.categoriaArmadura || 'Armadura Leve';
      if (tipoInventario === 'Gerais') categoriaSub = item.categoriaGeral || 'Equipamentos de Aventura';

      let payload = {
        isEdit: false,
        idAntigo: null,
        nomeAntigo: '',
        tipoAntigo: '',
        novoItem: {
          nome: item.nome,
          dados: {
            ...item,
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
      text: `${item.nome} foi enviado para a sua ficha.`,
      icon: 'success',
      background: '#111',
      color: '#fff',
      confirmButtonColor: '#890000',
      timer: 2000,
      showConfirmButton: false,
      customClass: { popup: 'popup-borda-vermelha' }
    });

  } catch (error) {
    console.error("Erro ao adicionar registro à ficha:", error);
    Swal.fire({
      title: 'Erro',
      text: 'Houve um problema de conexão ao salvar na ficha.',
      icon: 'error',
      background: '#111',
      color: '#fff',
      customClass: { popup: 'popup-borda-vermelha' }
    });
  }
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
    : '<p style="text-align:center; color:#888;">Nenhuma homebrew encontrada.</p>';

  const tituloModal = fonte === 'campanha' 
    ? `Homebrews da Campanha` 
    : `Suas Homebrews`;

  Swal.fire({
    title: tituloModal,
    html: `
      <div id="container-livro-modal" style="text-align: left; max-height: 55vh; overflow-y: auto; padding-right: 5px;">
        ${htmlConteudo}
      </div>
    `,
    width: '800px',
    background: '#111',
    color: '#fff',
    showConfirmButton: false,
    showCloseButton: true,
    customClass: { popup: 'popup-borda-vermelha' },
    didOpen: () => {}
  });
};

function renderizarBadgesLivro(item) {
    if (item.tipo !== 'Magia') return '';

    let badges = '';
    if (item.circulo) badges += `<span class="info-badge" style="background:#111; border:1px solid #333; padding:2px 6px; border-radius:3px;">${item.circulo} Círculo</span>`;
    if (item.classificacao) badges += `<span class="info-badge" style="background:#111; border:1px solid #333; padding:2px 6px; border-radius:3px;">${item.classificacao}</span>`;
    if (item.escola) badges += `<span class="info-badge" style="background:#111; border:1px solid #333; padding:2px 6px; border-radius:3px;">${item.escola}</span>`;

    if (!badges) return '';
    return `<div style="display: flex; flex-wrap: wrap; gap: 8px; margin-bottom: 15px;">${badges}</div>`;
}

function renderizarSpecsLivro(item) {
    let specs = '';

    if (item.tipo === 'Item') {
        if (item.danoSecundario) {
            if (item.dano) specs += `<span><strong style="color:#ff4d4d;">Dano:</strong> ${item.dano} <b>+</b> ${item.danoSecundario}</span>`;
        } else {
            if (item.dano) specs += `<span><strong style="color:#ff4d4d;">Dano:</strong> ${item.dano}</span>`;
        }
        if ((item.categoria === 'Armas' || item.categoria === 'Escudos') && item.multiplicador && item.margemAmeaca) {
            specs += `<span><strong style="color:#ff4d4d;">Crítico:</strong> ${item.margemAmeaca}/${item.multiplicador}x</span>`;
        }
        if (item.alcance) specs += `<span><strong style="color:#ff4d4d;">Alcance:</strong> ${item.alcance}</span>`;
        if (item.categoriaArma) specs += `<span><strong style="color:#ff4d4d;">Proficiência:</strong> ${item.categoriaArma}</span>`;
        if (item.empunhadura) specs += `<span><strong style="color:#ff4d4d;">Empunhadura:</strong> ${item.empunhadura}</span>`;
        if (item.tipoDano) specs += `<span><strong style="color:#ff4d4d;">Tipo do Dano:</strong> ${item.tipoDano}</span>`;
        if (item.periciaDiferente && item.periciaDiferente !== 'PADRÃO') specs += `<span><strong style="color:#ff4d4d;">Perícia Diferente:</strong> ${item.periciaDiferente}</span>`;
        if (item.somaAtributo && item.somaAtributo !== 'Não') specs += `<span><strong style="color:#ff4d4d;">Soma:</strong> ${item.somaAtributo}</span>`;
        if (item.categoria === 'Armaduras' || item.categoria === 'Escudos') {
            if (item.bonusDefesa !== undefined) specs += `<span><strong style="color:#ff4d4d;">Bônus da Defesa:</strong> ${item.bonusDefesa}</span>`;
            if (item.penalidadeArmadura !== undefined) specs += `<span><strong style="color:#ff4d4d;">Penalidade de Armadura:</strong> ${item.penalidadeArmadura}</span>`;
        }
        if (item.quantidade !== undefined && item.categoria === 'Munições') specs += `<span><strong style="color:#ff4d4d;">Quantidade:</strong> ${item.quantidade}</span>`;
        if (item.espaco !== undefined) specs += `<span><strong style="color:#ff4d4d;">Espaço:</strong> ${item.espaco}</span>`;
    }

    if (item.tipo === 'Magia') {
        if (item.execucao) specs += `<span><strong style="color:#ff4d4d;">Execução:</strong> ${item.execucao}</span>`;
        if (item.alcance) specs += `<span><strong style="color:#ff4d4d;">Alcance:</strong> ${item.alcance}</span>`;
        if (item.alvo) specs += `<span><strong style="color:#ff4d4d;">Alvo:</strong> ${item.alvo}</span>`;
        if (item.area) specs += `<span><strong style="color:#ff4d4d;">Área:</strong> ${item.area} ${item.tamanho || ''}</span>`;
        if (item.efeito) specs += `<span><strong style="color:#ff4d4d;">Efeito:</strong> ${item.efeito}</span>`;
        if (item.duracao) specs += `<span><strong style="color:#ff4d4d;">Duração:</strong> ${item.duracao}</span>`;
        if (item.resistencia) specs += `<span><strong style="color:#ff4d4d;">Resistência:</strong> ${item.resistencia} ${item.resistenciaQntd || ''}</span>`;
    }

    if (!specs) return '';
    return `<div class="hb-specs" style="display: grid; grid-template-columns: 1fr 1fr; gap: 5px 15px; margin-bottom: 15px;">${specs}</div>`;
}

function renderizarAprimoramentosLivro(item) {
    if (!item.aprimoramentos || item.aprimoramentos.length === 0) return '';

    let blocos = item.aprimoramentos.map(a => `
        <div class="hb-sub-item" style="background: #111; padding: 10px; border-radius: 4px; border-left: 3px solid #890000; margin-bottom: 5px;">
            <strong style="color:#ff4d4d;">• ${a.custo}</strong>
            <div class="sub-desc" style="margin-top: 5px;">${a.descricao}</div>
        </div>
    `).join('');

    return `
        <div class="hb-section" style="margin-bottom: 15px;">
            <strong style="display:block; color:#fff; margin-bottom:5px;">Aprimoramentos:</strong>
            ${blocos}
        </div>
    `;
}

function renderizarSubtituloLivro(item) {
    if (item.tipo === 'Item' && item.categoria) {
        return `<span class="hb-subtitle" style="font-size: 0.8rem; color: #890000;">${item.categoria}</span>`;
    }
    if (item.tipo === 'Habilidade' && item.tag) {
        return `<span class="hb-subtitle" style="font-size: 0.8rem; color: #890000;">${item.tag}</span>`;
    }
    if (item.tipo === 'Magia') {
        return `<span class="hb-subtitle" style="font-size: 0.8rem; color: #890000;">${item.tipo} ${item.classificacao || ''} ${item.escola || ''} ${item.circulo || ''}</span>`;
    }
    return `<span class="hb-subtitle" style="font-size: 0.8rem; color: #890000;">${item.tipo}</span>`;
}

const TAGS_PODERES_HAB = ['Combate','Destino','Magia','Concedidos','Tormenta','Grupo','Raça','Peso da Idade','Complicações'];

function normalizarListaLivro(fonte) {
    if (!fonte) return [];
    if (Array.isArray(fonte)) {
        return fonte.map(item => ({ ...item, nome: item.nome }));
    }
    return Object.entries(fonte).map(([nome, dados]) => {
        if (typeof dados === 'string') return { nome, descricao: dados };
        return { nome, ...dados };
    });
}

function obterPoderesRacaLivro(racaAlvo, usandoSubtipo) {
    return normalizarListaLivro(window.poderesRacasRPG).filter(p => {
        const tagPoder = p.tag;
        if (Array.isArray(tagPoder)) return tagPoder.includes(racaAlvo);
        if (!usandoSubtipo) return tagPoder === racaAlvo || !tagPoder;
        return tagPoder === racaAlvo;
    });
}

function obterPoderesDivindadeLivro(divindade) {
    const dados = (window.deusesRPG && window.deusesRPG[divindade]) || {};
    const poderes = dados.poderes || {};
    return Object.entries(poderes).map(([nome, descricao]) => ({ nome, descricao, tag: divindade }));
}

function obterComplicacoesLivro(tipo) {
    return normalizarListaLivro(window.complicacoesRPG).filter(c => {
        const tagC = c.tag || '';
        return tipo === 'Comportamental' ? tagC === 'Comportamental' : tagC !== 'Comportamental';
    });
}

function obterPoderesGeraisLivro(tag) {
    return normalizarListaLivro(window.poderesRPG).filter(p => (p.tag || '') === tag);
}

function tagCombina(tagItem, alvo) {
    if (Array.isArray(tagItem)) return tagItem.includes(alvo);
    if (typeof tagItem === 'string') return tagItem === alvo;
    return false;
}

function resolverTagHabilidade(item) {
    const st = window._livroHabState;

    if (st.aba === 'Poderes') {
        if (st.tag === 'Raça') return st.raca;
        if (st.tag === 'Concedidos') return st.divindade;
        if (st.tag === 'Complicações') {
            if (st.complicacao === 'Classes') {
                const t = Array.isArray(item.tag) ? item.tag.join(', ') : (item.tag || '');
                return `Complicação ${t}`.trim();
            }
            return st.complicacao;
        }
    }

    const tagRaw = item.tag;
    const fallback = st.aba === 'Classes' ? st.classe : st.tag;

    if (Array.isArray(tagRaw)) {
        if (tagRaw.includes(st.classe)) return st.classe;
        return tagRaw.length ? String(tagRaw[0]) : fallback;
    }
    if (!tagRaw) return fallback;
    return String(tagRaw);
}

function obterListaPoderesLivroHab() {
    const st = window._livroHabState;
    if (st.tag === 'Raça') {
        let racaAlvo = st.raca;
        let usandoSubtipo = false;
        if (st.raca === 'Duende' && st.tipoDuende === 'Presentes Duende') { racaAlvo = 'Presentes Duende'; usandoSubtipo = true; }
        else if (st.raca === 'Kallyanach' && st.tipoKally === 'Benção do Deus dos Dragões') { racaAlvo = 'Benção do Deus dos Dragões'; usandoSubtipo = true; }
        else if (st.raca === 'Suraggel' && st.tipoSuraggel === 'Herança dos Deuses') { racaAlvo = 'Herança dos Deuses'; usandoSubtipo = true; }
        else if (st.raca === 'Kobolds' && st.tipoKobolds === 'Talento do Bando') { racaAlvo = 'Talento do Bando'; usandoSubtipo = true; }
        return obterPoderesRacaLivro(racaAlvo, usandoSubtipo);
    }
    if (st.tag === 'Concedidos') return obterPoderesDivindadeLivro(st.divindade);
    if (st.tag === 'Complicações') return obterComplicacoesLivro(st.complicacao);
    return obterPoderesGeraisLivro(st.tag);
}

function obterListaClassesLivroHab() {
    const st = window._livroHabState;
    const classesRPGObj = window.classesRPG || {};

    const tagAlvo = (st.classe === 'Treinador' && st.tipoTreinador === 'Truques') ? 'Truques' : st.classe;

    let iniciais = [];
    if (tagAlvo !== 'Truques') {
        const classeInfo = classesRPGObj[st.classe] || {};
        if (classeInfo.habilidadesIniciais) {
            Object.entries(classeInfo.habilidadesIniciais).forEach(([nome, descricao]) => {
                iniciais.push({ nome, descricao, tag: st.classe, nvl: 1 });
            });
        }
    }

    const habClasseLista = normalizarListaLivro(window.habilidadesClassesRPG)
        .filter(h => tagCombina(h.tag, tagAlvo))
        .map(h => ({ ...h, nome: (h.nome || '').includes('|') ? h.nome.split('|')[0].trim() : h.nome }));

    const todasHabilidades = [...iniciais, ...habClasseLista]
        .sort((a, b) => (parseInt(a.nvl) || 0) - (parseInt(b.nvl) || 0));

    const poderesClasseLista = normalizarListaLivro(window.poderesClassesRPG)
        .filter(p => tagCombina(p.tag, tagAlvo) || (tagAlvo !== 'Truques' && p.nome === 'Aumento de Atributo'));

    return { habilidades: todasHabilidades, poderes: poderesClasseLista };
}

function opcoesClassesLivroHab() {
    return Object.keys(window.classesRPG || {}).filter(c => c !== 'Truques');
}

function opcoesRacasLivroHab() {
    const subtipos = ['Presentes Duende', 'Benção do Deus dos Dragões', 'Herança dos Deuses', 'Talento do Bando'];
    return Object.keys(window.racasRPG || {}).filter(r => !subtipos.includes(r));
}

function opcoesDivindadesLivroHab() {
    return Object.keys(window.deusesRPG || {});
}

function renderizarControlesLivroHab() {
    const st = window._livroHabState;
    let html = `
        <div style="display:flex; gap:10px; margin-bottom:15px;">
            <button type="button" onclick="mudarAbaLivroHab('Poderes')" style="flex:1; padding:8px; border-radius:4px; border:1px solid #890000; cursor:pointer; font-weight:bold; background:${st.aba === 'Poderes' ? '#890000' : '#222'}; color:#fff;">Poderes</button>
            <button type="button" onclick="mudarAbaLivroHab('Classes')" style="flex:1; padding:8px; border-radius:4px; border:1px solid #890000; cursor:pointer; font-weight:bold; background:${st.aba === 'Classes' ? '#890000' : '#222'}; color:#fff;">Classes</button>
        </div>
    `;

    if (st.aba === 'Poderes') {
        html += `
            <select id="sel-livrohab-tag" style="${swalInputDarkStyle}" onchange="mudarTagLivroHab(this.value)">
                ${TAGS_PODERES_HAB.map(t => `<option value="${t}" ${st.tag === t ? 'selected' : ''}>${t}</option>`).join('')}
            </select>
        `;
        if (st.tag === 'Concedidos') {
            html += `
                <select id="sel-livrohab-divindade" style="${swalInputDarkStyle}; margin-top:8px;" onchange="window._livroHabState.divindade=this.value; renderizarListaLivroHab();">
                    ${opcoesDivindadesLivroHab().map(d => `<option value="${d}" ${st.divindade === d ? 'selected' : ''}>${d}</option>`).join('')}
                </select>
            `;
        }
        if (st.tag === 'Complicações') {
            html += `
                <select id="sel-livrohab-complicacao" style="${swalInputDarkStyle}; margin-top:8px;" onchange="window._livroHabState.complicacao=this.value; renderizarListaLivroHab();">
                    <option value="Comportamental" ${st.complicacao === 'Comportamental' ? 'selected' : ''}>Comportamental</option>
                    <option value="Classes" ${st.complicacao === 'Classes' ? 'selected' : ''}>Classes</option>
                </select>
            `;
        }
        if (st.tag === 'Raça') {
            html += `
                <select id="sel-livrohab-raca" style="${swalInputDarkStyle}; margin-top:8px;" onchange="mudarRacaLivroHab(this.value)">
                    ${opcoesRacasLivroHab().map(r => `<option value="${r}" ${st.raca === r ? 'selected' : ''}>${r}</option>`).join('')}
                </select>
            `;
            if (st.raca === 'Duende') {
                html += `
                    <select id="sel-livrohab-duende" style="${swalInputDarkStyle}; margin-top:8px;" onchange="window._livroHabState.tipoDuende=this.value; renderizarListaLivroHab();">
                        <option value="Poderes de Duende" ${st.tipoDuende === 'Poderes de Duende' ? 'selected' : ''}>Poderes de Duende</option>
                        <option value="Presentes Duende" ${st.tipoDuende === 'Presentes Duende' ? 'selected' : ''}>Presentes Duende</option>
                    </select>
                `;
            }
            if (st.raca === 'Kallyanach') {
                html += `
                    <select id="sel-livrohab-kally" style="${swalInputDarkStyle}; margin-top:8px;" onchange="window._livroHabState.tipoKally=this.value; renderizarListaLivroHab();">
                        <option value="Poderes de Kallyanach" ${st.tipoKally === 'Poderes de Kallyanach' ? 'selected' : ''}>Poderes de Kallyanach</option>
                        <option value="Benção do Deus dos Dragões" ${st.tipoKally === 'Benção do Deus dos Dragões' ? 'selected' : ''}>Benção do Deus dos Dragões</option>
                    </select>
                `;
            }
            if (st.raca === 'Suraggel') {
                html += `
                    <select style="${swalInputDarkStyle}; margin-top:8px;" onchange="window._livroHabState.tipoSuraggel=this.value; renderizarListaLivroHab();">
                        <option value="Poderes de Suraggel" ${st.tipoSuraggel === 'Poderes de Suraggel' ? 'selected' : ''}>Poderes de Suraggel</option>
                        <option value="Herança dos Deuses" ${st.tipoSuraggel === 'Herança dos Deuses' ? 'selected' : ''}>Herança dos Deuses</option>
                    </select>`;
            }
            if (st.raca === 'Kobolds') {
                html += `
                    <select style="${swalInputDarkStyle}; margin-top:8px;" onchange="window._livroHabState.tipoKobolds=this.value; renderizarListaLivroHab();">
                        <option value="Poderes de Kobolds" ${st.tipoKobolds === 'Poderes de Kobolds' ? 'selected' : ''}>Poderes de Kobolds</option>
                        <option value="Talento do Bando" ${st.tipoKobolds === 'Talento do Bando' ? 'selected' : ''}>Talento do Bando</option>
                    </select>`;
            }
        }
     } else {
        html += `
            <select id="sel-livrohab-classe" style="${swalInputDarkStyle}" onchange="mudarClasseLivroHab(this.value)">
                ${opcoesClassesLivroHab().map(c => `<option value="${c}" ${st.classe === c ? 'selected' : ''}>${c}</option>`).join('')}
            </select>
        `;
        if (st.classe === 'Treinador') {
            html += `
                <select id="sel-livrohab-treinador" style="${swalInputDarkStyle}; margin-top:8px;" onchange="window._livroHabState.tipoTreinador=this.value; renderizarListaLivroHab();">
                    <option value="Poder de Treinador" ${st.tipoTreinador === 'Poder de Treinador' ? 'selected' : ''}>Poder de Treinador</option>
                    <option value="Truques" ${st.tipoTreinador === 'Truques' ? 'selected' : ''}>Truques</option>
                </select>
            `;
        }
    }

    return html;
}

window.mudarAbaLivroHab = function(aba) {
    window._livroHabState.aba = aba;
    document.getElementById('filtros-livrohab').innerHTML = renderizarControlesLivroHab();
    renderizarListaLivroHab();
};

window.mudarTagLivroHab = function(tag) {
    window._livroHabState.tag = tag;
    document.getElementById('filtros-livrohab').innerHTML = renderizarControlesLivroHab();
    renderizarListaLivroHab();
};

window.mudarRacaLivroHab = function(raca) {
    window._livroHabState.raca = raca;
    window._livroHabState.tipoDuende = 'Poderes de Duende';
    window._livroHabState.tipoKally = 'Poderes de Kallyanach';
    window._livroHabState.tipoSuraggel = 'Poderes de Suraggel';
    window._livroHabState.tipoKobolds = 'Poderes de Kobolds';
    document.getElementById('filtros-livrohab').innerHTML = renderizarControlesLivroHab();
    renderizarListaLivroHab();
};

window.mudarClasseLivroHab = function(classe) {
    window._livroHabState.classe = classe;
    window._livroHabState.tipoTreinador = 'Poder de Treinador';
    document.getElementById('filtros-livrohab').innerHTML = renderizarControlesLivroHab();
    renderizarListaLivroHab();
};

function renderizarCardLivroHab(item, mostrarNivel = false) {
    return `
        <div class="hb-card" data-nome="${item.nome}" style="background-color: #222; border: 1px solid #444; border-radius: 5px; margin-bottom: 10px; padding: 12px; cursor: pointer;">
            <div class="hb-card-header" onclick="toggleCardHbModal(this)" style="display: flex; justify-content: space-between; align-items: center;">
                <div class="hb-card-title" style="display: flex; flex-direction: column;">
                    <span class="hb-name" style="font-weight: bold; font-size: 1.1rem; color: #fff;">${item.nome.toUpperCase()}</span>
                    <span class="hb-subtitle" style="font-size: 0.8rem; color: #890000;">${mostrarNivel ? `Nível ${item.nvl || 1} — ` : ''}${item.tag || ''}</span>
                </div>
                <i class="fa-solid fa-chevron-down toggle-icon" style="transition: transform 0.3s; color: #890000;"></i>
            </div>
            <div class="hb-card-content" style="display: none; padding-top: 15px; border-top: 1px dashed #444; margin-top: 10px; font-size: 0.9rem; color: #ccc;">
                ${item.descricao
                    ? `<div class="descricao-container">
                           <strong style="color: #fff; display: block; margin-bottom: 5px; border-bottom: 1px solid #333; padding-bottom: 3px;">Descrição</strong>
                           <div class="hb-description">${item.descricao}</div>
                       </div>`
                    : `<p class="empty-message" style="color:#888; font-style:italic;">Sem descrição.</p>`
                }
                <button onclick="adicionarItemNaFicha('${item.id_doc}', 'oficial')" type="button"
                    style="margin-top: 15px; width: 100%; padding: 10px; background-color: #890000; color: #fff; border: none; border-radius: 4px; font-weight: bold; cursor: pointer;">
                    <i class="fa-solid fa-plus"></i> Adicionar à Ficha
                </button>
            </div>
        </div>
    `;
}

window.renderizarListaLivroHab = function() {
    const st = window._livroHabState;
    const container = document.getElementById('container-livro-modal');
    if (!container) return;

    if (st.aba === 'Poderes') {
        const itens = obterListaPoderesLivroHab().map((p, idx) => ({
            ...p,
            tipo: 'Habilidade',
            id_doc: `livro-hab-poder-${idx}-${p.nome}`,
            tag: resolverTagHabilidade(p)
        }));
        window.livroOficialGlobais = itens;
        container.innerHTML = itens.length
            ? itens.map(item => renderizarCardLivroHab(item)).join('')
            : '<p style="text-align:center; color:#888; font-style:italic;">Nenhuma habilidade encontrada com esse filtro.</p>';
    } else {
        const { habilidades, poderes } = obterListaClassesLivroHab();
        const habsComTipo = habilidades.map((h, idx) => ({
            ...h, tipo: 'Habilidade', id_doc: `livro-hab-classehab-${idx}-${h.nome}`, tag: resolverTagHabilidade(h)
        }));
        const poderesComTipo = poderes.map((p, idx) => ({
            ...p, tipo: 'Habilidade', id_doc: `livro-hab-classepoder-${idx}-${p.nome}`, tag: resolverTagHabilidade(p)
        }));
        window.livroOficialGlobais = [...habsComTipo, ...poderesComTipo];

        let html = '';
        if (habsComTipo.length) {
            html += `<h4 style="color:#fff; margin: 10px 0;">Habilidades</h4>`;
            html += habsComTipo.map(item => renderizarCardLivroHab(item, true)).join('');
        }
        if (poderesComTipo.length) {
            html += `<h4 style="color:#fff; margin: 15px 0 10px;">Poderes</h4>`;
            html += poderesComTipo.map(item => renderizarCardLivroHab(item)).join('');
        }
        container.innerHTML = html || '<p style="text-align:center; color:#888; font-style:italic;">Nenhuma habilidade encontrada para esta classe.</p>';
    }
};

window.abrirModalLivroHabilidades = function() {
    window._livroHabState = window._livroHabState || {
        aba: 'Poderes',
        tag: 'Combate',
        divindade: null,
        raca: null,
        tipoDuende: 'Poderes de Duende',
        tipoKally: 'Poderes de Kallyanach',
        tipoSuraggel: 'Poderes de Suraggel',
        tipoKobolds: 'Poderes de Kobolds',
        complicacao: 'Comportamental',
        classe: null,
        tipoTreinador: 'Poder de Treinador'
    };
    const st = window._livroHabState;
    if (!st.divindade) st.divindade = opcoesDivindadesLivroHab()[0];
    if (!st.raca) st.raca = opcoesRacasLivroHab()[0];
    if (!st.classe) st.classe = opcoesClassesLivroHab()[0];

    Swal.fire({
        title: 'Adicionar Habilidades',
        html: `
            <div id="filtros-livrohab">${renderizarControlesLivroHab()}</div>
            <input type="text" id="input-filtro-livro" 
                   placeholder="Buscar habilidade por nome ou tag" 
                   onkeyup="filtrarItensLivroModal()" 
                   class="input-busca-modal"
                   style="width: 100%; padding: 10px; margin: 15px 0; background: #222; color: #fff; border: 1px solid #444; border-radius: 4px;">
            <div id="container-livro-modal" style="text-align: left; max-height: 45vh; overflow-y: auto; padding-right: 5px;"></div>
        `,
        width: '800px',
        background: '#111',
        color: '#fff',
        showConfirmButton: false,
        showCloseButton: true,
        customClass: { popup: 'popup-borda-vermelha' },
        didOpen: () => {
            renderizarListaLivroHab();
        }
    });
};

const CLASSIFICACOES_MAGIA = ['Arcana', 'Divina'];
const ESCOLAS_MAGIA = ['Abjuração', 'Adivinhação', 'Convocação', 'Encantamento', 'Evocação', 'Ilusão', 'Necromancia', 'Transmutação'];
const CIRCULOS_MAGIA = ['1°', '2°', '3°', '4°', '5°'];

function obterListaMagiasLivro() {
    const st = window._livroMagiaState;
    const todas = normalizarListaLivro(window.magiasRPG);

    return todas.filter(m => {
        const bateClass = st.classificacao === 'Todas' || m.classificacao === st.classificacao;
        const bateEscola = st.escola === 'Todas' || m.escola === st.escola;
        const bateCirculo = st.circulo === 'Todos' || m.circulo === st.circulo;
        return bateClass && bateEscola && bateCirculo;
    });
}

function renderizarControlesLivroMagia() {
    const st = window._livroMagiaState;

    return `
        <select id="sel-livromagia-class" style="${swalInputDarkStyle}" onchange="window._livroMagiaState.classificacao=this.value; renderizarListaLivroMagia();">
            ${CLASSIFICACOES_MAGIA.map(c => `<option value="${c}" ${st.classificacao === c ? 'selected' : ''}>${c}</option>`).join('')}
            <option value="Todas" ${st.classificacao === 'Todas' ? 'selected' : ''}>Todas</option>
        </select>
        <select id="sel-livromagia-escola" style="${swalInputDarkStyle}; margin-top:8px;" onchange="window._livroMagiaState.escola=this.value; renderizarListaLivroMagia();">
            ${ESCOLAS_MAGIA.map(e => `<option value="${e}" ${st.escola === e ? 'selected' : ''}>${e}</option>`).join('')}
            <option value="Todas" ${st.escola === 'Todas' ? 'selected' : ''}>Todas</option>
        </select>
        <select id="sel-livromagia-circulo" style="${swalInputDarkStyle}; margin-top:8px;" onchange="window._livroMagiaState.circulo=this.value; renderizarListaLivroMagia();">
            ${CIRCULOS_MAGIA.map(c => `<option value="${c}" ${st.circulo === c ? 'selected' : ''}>${c}</option>`).join('')}
            <option value="Todos" ${st.circulo === 'Todos' ? 'selected' : ''}>Todos</option>
        </select>
    `;
}

window.renderizarListaLivroMagia = function() {
    const container = document.getElementById('container-livro-modal');
    if (!container) return;

    const itens = obterListaMagiasLivro().map((m, idx) => ({
        ...m,
        tipo: 'Magia',
        id_doc: `livro-magia-${idx}-${m.nome}`
    }));

    window.livroOficialGlobais = itens;

    container.innerHTML = itens.length
        ? itens.map(item => `
            <div class="hb-card" style="background-color: #222; border: 1px solid #444; border-radius: 5px; margin-bottom: 10px; padding: 12px; cursor: pointer;">
                <div class="hb-card-header" onclick="toggleCardHbModal(this)" style="display: flex; justify-content: space-between; align-items: center;">
                    <div class="hb-card-title" style="display: flex; flex-direction: column;">
                        <span class="hb-name" style="font-weight: bold; font-size: 1.1rem; color: #fff;">${item.nome.toUpperCase()}</span>
                        ${renderizarSubtituloLivro(item)}
                    </div>
                    <i class="fa-solid fa-chevron-down toggle-icon" style="transition: transform 0.3s; color: #890000;"></i>
                </div>
                <div class="hb-card-content" style="display: none; padding-top: 15px; border-top: 1px dashed #444; margin-top: 10px; font-size: 0.9rem; color: #ccc;">
                    ${renderizarBadgesLivro(item)}
                    ${renderizarSpecsLivro(item)}
                    ${item.descricao
                        ? `<div class="descricao-container">
                               <strong style="color: #fff; display: block; margin-bottom: 5px; border-bottom: 1px solid #333; padding-bottom: 3px;">Descrição</strong>
                               <div class="hb-description">${item.descricao}</div>
                           </div>`
                        : `<p class="empty-message" style="color:#888; font-style:italic;">Sem descrição.</p>`
                    }
                    ${renderizarAprimoramentosLivro(item)}
                    <button onclick="adicionarItemNaFicha('${item.id_doc}', 'oficial')" type="button"
                        style="margin-top: 15px; width: 100%; padding: 10px; background-color: #890000; color: #fff; border: none; border-radius: 4px; font-weight: bold; cursor: pointer;">
                        <i class="fa-solid fa-plus"></i> Adicionar à Ficha
                    </button>
                </div>
            </div>
        `).join('')
        : '<p style="text-align:center; color:#888; font-style:italic;">Nenhuma magia encontrada com esse filtro.</p>';
};

window.abrirModalLivroMagias = function() {
    window._livroMagiaState = window._livroMagiaState || {
        classificacao: 'Arcana',
        escola: 'Abjuração',
        circulo: '1°'
    };

    Swal.fire({
        title: 'Adicionar Magias',
        html: `
            <div id="filtros-livromagia">${renderizarControlesLivroMagia()}</div>
            <input type="text" id="input-filtro-livro" 
                   placeholder="Buscar magia por nome..." 
                   onkeyup="filtrarItensLivroModal()" 
                   class="input-busca-modal"
                   style="width: 100%; padding: 10px; margin: 15px 0; background: #222; color: #fff; border: 1px solid #444; border-radius: 4px;">
            <div id="container-livro-modal" style="text-align: left; max-height: 45vh; overflow-y: auto; padding-right: 5px;"></div>
        `,
        width: '800px',
        background: '#111',
        color: '#fff',
        showConfirmButton: false,
        showCloseButton: true,
        customClass: { popup: 'popup-borda-vermelha' },
        didOpen: () => {
            renderizarListaLivroMagia();
        }
    });
};

const TIPO_ITEM = [
    'Armas',
    'Munições',
    'Armaduras',
    'Escudos',
    'Itens Mágicos',
    'Gerais'
];

const PROFICIENCIAS_ARMAS = [
    'Arma Simples',
    'Arma Marcial',
    'Arma Exótica',
    'Arma de Fogo'
];

const PROFICIENCIAS_ARMADURAS = [
    'Armadura Leve',
    'Armadura Pesada'
];

const CATEGORIAS_MAGICOS = [
    'Armas',
    'Armaduras',
    'Escudos',
    'Esotéricos',
    'Acessórios',
    'Artefatos',
    'Litúrgicos'
];

const CATEGORIA_GERAL = [
    'Equipamentos de Aventura',
    'Ferramentas',
    'Vestuários',
    'Esotéricos',
    'Alquímicos',
    'Aparatos',
    'Alimentações',
    'Animais',
    'Veículos'
];

const TIPO_ALQUIMICO = [
    'Preparados',
    'Catalisadores',
    'Venenos'
];

function obterListaItensLivro() {
    const st = window._livroItemState;
    const todos = normalizarListaLivro(window.itensRPG);

    return todos.filter(i => {
        if (i.tipo !== st.tipo) {
            if (st.tipo !== 'Itens Mágicos') {
                return false;
            }
        }

        if (st.tipo !== 'Itens Mágicos') {
            const categoriaItem = (i.categoria || '').toString().toLowerCase();

            const ehEspecifico = i.especifico === true || String(i.especifico).toLowerCase() === 'true';
            const ehArtefato = i.artefato === true || String(i.artefato).toLowerCase() === 'true' || categoriaItem === 'artefato';
            const ehLiturgico = i.liturgico === true || String(i.liturgico).toLowerCase() === 'true' || categoriaItem === 'litúrgico';

            if (ehEspecifico || ehArtefato || ehLiturgico) return false;
        }

        if (st.tipo === 'Itens Mágicos') {
            const tipoMagico = st.magico.toLowerCase();

            const tipoItem = (i.tipo || '').toString().toLowerCase();
            const categoria = (i.categoria || '').toString().toLowerCase();

            const especifico = i.especifico === true;

            const isArtefato =
                i.artefato === true ||
                categoria === 'artefato';

            const isLiturgico =
                i.liturgico === true ||
                categoria === 'litúrgico';

            if (tipoMagico === 'artefatos') {
                return isArtefato;
            }

            if (tipoMagico === 'litúrgicos') {
                return isLiturgico;
            }

            if (
                tipoMagico === 'armas' ||
                tipoMagico === 'armaduras' ||
                tipoMagico === 'escudos'
            ) {
                return tipoItem === tipoMagico && especifico;
            }

            if (tipoMagico === 'esotéricos') {
                return categoria === 'esotéricos' && especifico;
            }

            if (tipoMagico === 'acessórios') {
                return tipoItem === 'acessórios';
            }

            return false;
        }

        if (st.tipo === 'Armas') {
            return i.categoria === st.proficiencia;
        }

        if (st.tipo === 'Armaduras') {
            return i.categoria === st.proficiencia;
        }

        if (st.tipo === 'Gerais') {
            const categoria = i.categoria;

            if (categoria === 'Alquímicos') {
                if (st.categoriaGeral !== 'Alquímicos') {
                    return false;
                }

                return i.tipoGeral === st.tipoAlquimico;
            }

            return categoria === st.categoriaGeral;
        }

        return true;
    });
}

function renderizarControlesLivroItem() {
    const st = window._livroItemState;

    let html = `
        <select id="sel-livroitem-tipo"
            style="${swalInputDarkStyle}"
            onchange="mudarTipoLivroItem(this.value)">
            ${TIPO_ITEM.map(t => `
                <option value="${t}" ${st.tipo === t ? 'selected' : ''}>
                    ${t}
                </option>
            `).join('')}
        </select>
    `;

    if (st.tipo === 'Armas') {
        html += `
            <select id="sel-livroitem-prof"
                style="${swalInputDarkStyle}; margin-top:8px;"
                onchange="window._livroItemState.proficiencia=this.value; renderizarListaLivroItem();">
                ${PROFICIENCIAS_ARMAS.map(p => `
                    <option value="${p}" ${st.proficiencia === p ? 'selected' : ''}>
                        ${p}
                    </option>
                `).join('')}
            </select>
        `;
    }

    if (st.tipo === 'Armaduras') {
        html += `
            <select id="sel-livroitem-prof"
                style="${swalInputDarkStyle}; margin-top:8px;"
                onchange="window._livroItemState.proficiencia=this.value; renderizarListaLivroItem();">
                ${PROFICIENCIAS_ARMADURAS.map(p => `
                    <option value="${p}" ${st.proficiencia === p ? 'selected' : ''}>
                        ${p}
                    </option>
                `).join('')}
            </select>
        `;
    }

    if (st.tipo === 'Itens Mágicos') {
        html += `
            <select id="sel-livroitem-magico"
                style="${swalInputDarkStyle}; margin-top:8px;"
                onchange="window._livroItemState.magico=this.value; renderizarListaLivroItem();">
                ${CATEGORIAS_MAGICOS.map(m => `
                    <option value="${m}" ${st.magico === m ? 'selected' : ''}>
                        ${m}
                    </option>
                `).join('')}
            </select>
        `;
    }

    if (st.tipo === 'Gerais') {
        html += `
            <select id="sel-livroitem-categoriageral"
                style="${swalInputDarkStyle}; margin-top:8px;"
                onchange="mudarCategoriaGeralLivroItem(this.value)">
                ${CATEGORIA_GERAL.map(c => `
                    <option value="${c}" ${st.categoriaGeral === c ? 'selected' : ''}>
                        ${c}
                    </option>
                `).join('')}
            </select>
        `;

        if (st.categoriaGeral === 'Alquímicos') {
            html += `
                <select id="sel-livroitem-alquimico"
                    style="${swalInputDarkStyle}; margin-top:8px;"
                    onchange="window._livroItemState.tipoAlquimico=this.value; renderizarListaLivroItem();">
                    ${TIPO_ALQUIMICO.map(t => `
                        <option value="${t}" ${st.tipoAlquimico === t ? 'selected' : ''}>
                            ${t}
                        </option>
                    `).join('')}
                </select>
            `;
        }
    }

    return html;
}

window.mudarTipoLivroItem = function(tipo) {
    window._livroItemState.tipo = tipo;

    window._livroItemState.proficiencia =
        tipo === 'Armas'
            ? PROFICIENCIAS_ARMAS[0]
            : tipo === 'Armaduras'
                ? PROFICIENCIAS_ARMADURAS[0]
                : null;

    window._livroItemState.magico =
        tipo === 'Itens Mágicos'
            ? CATEGORIAS_MAGICOS[0]
            : window._livroItemState.magico;

    window._livroItemState.categoriaGeral =
        tipo === 'Gerais'
            ? CATEGORIA_GERAL[0]
            : null;

    window._livroItemState.tipoAlquimico = TIPO_ALQUIMICO[0];

    document.getElementById('filtros-livroitem').innerHTML =
        renderizarControlesLivroItem();

    renderizarListaLivroItem();
};

window.mudarCategoriaGeralLivroItem = function(cat) {
    window._livroItemState.categoriaGeral = cat;
    window._livroItemState.tipoAlquimico = TIPO_ALQUIMICO[0];
    document.getElementById('filtros-livroitem').innerHTML = renderizarControlesLivroItem();
    renderizarListaLivroItem();
};

window.renderizarListaLivroItem = function() {
    const container = document.getElementById('container-livro-modal');
    if (!container) return;

    const itens = obterListaItensLivro().map((i, idx) => {
        const tipoPrincipal = i.tipo;
        return {
            ...i,
            categoriaArma: tipoPrincipal === 'Armas' ? i.categoria : undefined,
            categoriaArmadura: tipoPrincipal === 'Armaduras' ? i.categoria : undefined,
            categoriaGeral: tipoPrincipal === 'Gerais' ? i.categoria : undefined,
            categoria: tipoPrincipal,
            tipo: 'Item',
            id_doc: `livro-item-${idx}-${i.nome}`
        };
    });

    window.livroOficialGlobais = itens;

    container.innerHTML = itens.length
        ? itens.map(item => `
            <div class="hb-card" style="background-color: #222; border: 1px solid #444; border-radius: 5px; margin-bottom: 10px; padding: 12px; cursor: pointer;">
                <div class="hb-card-header" onclick="toggleCardHbModal(this)" style="display: flex; justify-content: space-between; align-items: center;">
                    <div class="hb-card-title" style="display: flex; flex-direction: column;">
                        <span class="hb-name" style="font-weight: bold; font-size: 1.1rem; color: #fff;">${item.nome.toUpperCase()}</span>
                        ${renderizarSubtituloLivro(item)}
                    </div>
                    <i class="fa-solid fa-chevron-down toggle-icon" style="transition: transform 0.3s; color: #890000;"></i>
                </div>
                <div class="hb-card-content" style="display: none; padding-top: 15px; border-top: 1px dashed #444; margin-top: 10px; font-size: 0.9rem; color: #ccc;">
                    ${renderizarSpecsLivro(item)}
                    ${renderizarAprimoramentosLivro(item)}
                    ${item.descricao
                        ? `<div class="descricao-container">
                               <strong style="color: #fff; display: block; margin-bottom: 5px; border-bottom: 1px solid #333; padding-bottom: 3px;">Descrição</strong>
                               <div class="hb-description">${item.descricao}</div>
                           </div>`
                        : `<p class="empty-message" style="color:#888; font-style:italic;">Sem descrição.</p>`
                    }
                    <button onclick="adicionarItemNaFicha('${item.id_doc}', 'oficial')" type="button"
                        style="margin-top: 15px; width: 100%; padding: 10px; background-color: #890000; color: #fff; border: none; border-radius: 4px; font-weight: bold; cursor: pointer;">
                        <i class="fa-solid fa-plus"></i> Adicionar à Ficha
                    </button>
                </div>
            </div>
        `).join('')
        : '<p style="text-align:center; color:#888; font-style:italic;">Nenhum item encontrado com esse filtro.</p>';
};

window.abrirModalLivroItens = function() {
    window._livroItemState = window._livroItemState || {
        tipo: 'Armas',
        proficiencia: PROFICIENCIAS_ARMAS[0],
        categoriaGeral: null,
        tipoAlquimico: TIPO_ALQUIMICO[0],
        magico: CATEGORIAS_MAGICOS[0]
    };

    Swal.fire({
        title: 'Adicionar Itens',
        html: `
            <div id="filtros-livroitem">${renderizarControlesLivroItem()}</div>
            <input type="text" id="input-filtro-livro" 
                   placeholder="Buscar item por nome..." 
                   onkeyup="filtrarItensLivroModal()" 
                   class="input-busca-modal"
                   style="width: 100%; padding: 10px; margin: 15px 0; background: #222; color: #fff; border: 1px solid #444; border-radius: 4px;">
            <div id="container-livro-modal" style="text-align: left; max-height: 45vh; overflow-y: auto; padding-right: 5px;"></div>
        `,
        width: '800px',
        background: '#111',
        color: '#fff',
        showConfirmButton: false,
        showCloseButton: true,
        customClass: { popup: 'popup-borda-vermelha' },
        didOpen: () => {
            renderizarListaLivroItem();
        }
    });
};

window.adicionarDoLivro = async function(tipo) {
    if (tipo === 'Habilidade') {
        abrirModalLivroHabilidades();
        return;
    }

    if (tipo === 'Magia') {
        abrirModalLivroMagias();
        return;
    }

    if (tipo === 'Item') {
        abrirModalLivroItens();
        return;
    }
};

function toggleDropdownNivel(event) {
    event.stopPropagation();
    const dropdown = document.getElementById('dropdown-nivel');

    if (dropdown.style.display !== 'none') {
        dropdown.style.display = 'none';
        return;
    }

    const somaMulti = (Array.isArray(window.multiclassesData) ? window.multiclassesData : [])
        .reduce((s, m) => s + (parseInt(m.nivel) || 0), 0);
    const maximo = Math.max(1, 20 - somaMulti);

    dropdown.innerHTML = '';
    for (let n = 1; n <= maximo; n++) {
        const div = document.createElement('div');
        div.className = 'dropdown-item';
        div.innerText = n;
        div.style.padding = '8px';
        div.style.cursor = 'pointer';
        div.style.color = 'white';
        div.onmouseover = () => div.style.backgroundColor = '#333';
        div.onmouseout = () => div.style.backgroundColor = 'transparent';
        div.onclick = () => selecionarNivel(n);
        dropdown.appendChild(div);
    }
    dropdown.style.display = 'block';
}

document.addEventListener('click', () => {
    const d = document.getElementById('dropdown-nivel');
    if (d) d.style.display = 'none';
});

function aplicarNovoMaximo(tipo, novoMax) {
    const ehVida = tipo === 'vida';
    const inputAtual = document.getElementById(ehVida ? 'in-vida-atual' : 'in-mana-atual');
    const inputMax = document.getElementById(ehVida ? 'in-vida-max' : 'in-mana-max');

    let maxAntigo = parseInt(inputMax.dataset.oldMax);
    if (isNaN(maxAntigo)) {
        maxAntigo = parseInt(inputMax.getAttribute('value')) || 1;
    }

    const atualAntigo = parseInt(inputAtual.value) || 0;

    let atualNovo = atualAntigo;
    if (atualAntigo > 0) {
        const proporcao = maxAntigo > 0 ? atualAntigo / maxAntigo : 1;
        atualNovo = Math.min(novoMax, Math.max(0, Math.round(novoMax * proporcao)));
    }

    inputMax.dataset.oldMax = novoMax;
    
    inputMax.value = novoMax;
    inputAtual.value = atualNovo;

    return { max: novoMax, atual: atualNovo };
}

async function selecionarNivel(novoNivel) {
    document.getElementById('dropdown-nivel').style.display = 'none';

    const nivelAntigo = parseInt(document.getElementById('input-nivel').value) || 1;
    if (novoNivel === nivelAntigo) return;

    const dif = novoNivel - nivelAntigo;

    document.getElementById('texto-nivel').innerText = novoNivel;
    document.getElementById('input-nivel').value = novoNivel;

    const updates = { nivel: novoNivel };

    const elNivelPerso = document.getElementById('texto-nivel-estatico');
    const nivelPersoAntigo = parseInt(elNivelPerso.innerText) || 1;
    const nivelPersoNovo = Math.max(1, nivelPersoAntigo + dif);
    elNivelPerso.innerText = nivelPersoNovo;
    updates.nivelPersonagem = nivelPersoNovo;

    const classe = document.getElementById('hidden-classe-nome')?.value;
    const ganho = obterGanhoClasse(classe, { principal: true });

    if (ganho) {
        const con = parseInt(document.getElementById('span-attr-constituicao').innerText) || 0;

        const vidaMaxAntiga = lerMaximo('vida');
        const mpMaxAntigo = lerMaximo('mana');

        const novaVidaMax = Math.max(1, vidaMaxAntiga + ganhoVidaPorNivelEfetivo(ganho.vpn, con) * dif);
        const novoMpMax = Math.max(1, mpMaxAntigo + ganho.mpn * dif);

        const v = aplicarNovoMaximo('vida', novaVidaMax);
        const m = aplicarNovoMaximo('mana', novoMpMax);

        updates.vida = v.max;
        updates.vidaAtual = v.atual;
        updates.pontosMecanica = m.max;
        updates.pontosMecanicaAtual = m.atual;

        recalcularBarrasVisuais();
    }

    atualizarTodasAsPericias();

    const persoId = window.location.pathname.split('/').pop();
    try {
        await fetch(`/api/personagem/${persoId}/atualizar-status`, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(updates)
        });
    } catch (error) {
        console.error("Erro ao salvar nível:", error);
    }

    if (document.getElementById('span-magia-cd')) atualizarCDMagia();
}

function lerMaximo(tipo) {
    const input = document.getElementById(tipo === 'vida' ? 'in-vida-max' : 'in-mana-max');
    return input ? (parseInt(input.value) || 1) : 1;
}

async function salvarMaximo(campo, valor) {
    if (!window.podeEditar) return;

    let novaMax = parseInt(valor);
    if (isNaN(novaMax) || novaMax < 1) novaMax = 1;

    const idInputMax = campo === 'vida' ? 'in-vida-max' : 'in-mana-max';
    document.getElementById(idInputMax).value = novaMax;

    const r = aplicarNovoMaximo(campo, novaMax);
    
    const idInputAtual = campo === 'vida' ? 'in-vida-atual' : 'in-mana-atual';
    document.getElementById(idInputAtual).value = r.atual;

    recalcularBarrasVisuais();

    const persoId = window.location.pathname.split('/').pop();
    
    const dadosParaSalvar = campo === 'vida' 
        ? { vida: r.max, vidaAtual: r.atual }
        : { pontosMecanica: r.max, pontosMecanicaAtual: r.atual };

    try {
        await fetch(`/api/personagem/${persoId}/atualizar-status`, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(dadosParaSalvar)
        });
    } catch (error) {
        console.error(`Erro ao salvar ${campo} máximo:`, error);
    }
}

function recalcularBarrasVisuais() {
    let inputVidaMax = document.getElementById('in-vida-max');
    let vidaAtual = parseInt(document.getElementById('in-vida-atual').value) || 0;
    let vidaMax = parseInt(inputVidaMax.value) || 1; 
    let vidaTemp = parseInt(document.getElementById('in-vida-temp').value) || 0;
    
    let pctVida = 0;
    let corVida = '#890000';
    let labelVida = 'Vida';

    if (vidaAtual <= 0) {
        let limiteMorte = Math.max(10, Math.ceil(vidaMax / 2));
        pctVida = Math.min(100, (Math.abs(vidaAtual) / limiteMorte) * 100);
        corVida = '#550000';
        labelVida = `Morrendo (Limite -${limiteMorte})`; 
    } else {
        pctVida = Math.max(0, Math.min(100, (vidaAtual / vidaMax) * 100));
    }

    document.getElementById('barra-vida').style.background = `linear-gradient(90deg, ${corVida} ${pctVida}%, #222 ${pctVida}%)`;
    document.getElementById('txt-vida-label').innerText = labelVida;

    let boxVidaTemp = document.getElementById('box-vida-temp');
    boxVidaTemp.className = vidaTemp > 0 ? 'box-temp-vida preenchido' : 'box-temp-vida vazio';

    let manaAtual = parseInt(document.getElementById('in-mana-atual').value) || 0;
    let manaMax = parseInt(document.getElementById('in-mana-max').value) || 1;
    let manaTemp = parseInt(document.getElementById('in-mana-temp').value) || 0;

    let pctMana = Math.max(0, Math.min(100, (manaAtual / manaMax) * 100));
    
    document.getElementById('barra-mana').style.background = `linear-gradient(90deg, #004489 ${pctMana}%, #222 ${pctMana}%)`;

    let boxManaTemp = document.getElementById('box-mana-temp');
    boxManaTemp.className = manaTemp > 0 ? 'box-temp-mana preenchido' : 'box-temp-mana vazio';
}

document.addEventListener("DOMContentLoaded", recalcularBarrasVisuais);

function ajustarStatus(campo, delta) {
    let ehVida = campo === 'vidaAtual';
    let inputId = ehVida ? 'in-vida-atual' : 'in-mana-atual';
    let maxId = ehVida ? 'in-vida-max' : 'in-mana-max';
    
    let inputEl = document.getElementById(inputId);
    let maxEl = document.getElementById(maxId);
    
    if (!inputEl || !maxEl) return;

    let valorAtual = parseInt(inputEl.value) || 0;
    let valorMax = parseInt(maxEl.value) || 1;
    
    let novoValor = valorAtual + delta;
    
    if (novoValor > valorMax) {
        novoValor = valorMax;
    }
    
    if (!ehVida && novoValor < 0) {
        novoValor = 0;
    }
    
    inputEl.value = novoValor;
    salvarStatus(campo, novoValor);
}

async function salvarStatus(campo, valor) {
    const persoId = window.location.pathname.split('/').pop();
    let numValor = parseInt(valor) || 0;

    let ehVida = campo === 'vidaAtual';
    let maxId = ehVida ? 'in-vida-max' : (campo === 'pontosMecanicaAtual' ? 'in-mana-max' : null);
    
    if (maxId) {
        let valorMax = parseInt(document.getElementById(maxId).value) || 1;
        if (numValor > valorMax) numValor = valorMax;
        if (!ehVida && numValor < 0) numValor = 0;
        
        let inputAtual = document.getElementById(ehVida ? 'in-vida-atual' : 'in-mana-atual');
        if (inputAtual) inputAtual.value = numValor;
    }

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

const TABELA_XP = {
    1: 0, 
    2: 1000, 
    3: 3000, 
    4: 6000, 
    5: 10000, 
    6: 15000, 
    7: 21000, 
    8: 28000, 
    9: 36000, 
    10: 45000,
    11: 55000, 
    12: 66000, 
    13: 78000, 
    14: 91000, 
    15: 105000, 
    16: 120000, 
    17: 136000, 
    18: 153000,
    19: 171000, 
    20: 190000
};

function calcularNivelPorXp(xp) {
    let nivel = 1;
    for (let n = 1; n <= 20; n++) {
        if (xp >= TABELA_XP[n]) nivel = n;
    }
    return nivel;
}

window.abrirModalXp = async function() {
    const xpAtual = parseInt(document.getElementById('in-exp').value) || 0;
    const nivelTotal = parseInt(document.getElementById('texto-nivel-estatico').innerText) || 1;

    const mensagem = nivelTotal >= 20
        ? 'Nível Máximo atingido!'
        : `Faltam ${TABELA_XP[nivelTotal + 1] - xpAtual} XP para o nível ${nivelTotal + 1}`;

    const result = await Swal.fire({
        title: 'Pontos de Experiência',
        html: `
            <input type="number" id="swal-xp-input" value="${xpAtual}"
                   style="${swalInputDarkStyle}; width: 150px; text-align: center;">
            <div style="color: #aaa; font-size: 0.9rem; margin-top: 10px;">${mensagem}</div>
        `,
        background: '#111',
        color: '#fff',
        allowOutsideClick: false,
        showCancelButton: true,
        confirmButtonText: 'Salvar',
        cancelButtonText: 'Cancelar',
        confirmButtonColor: '#890000',
        cancelButtonColor: '#333',
        customClass: { popup: 'popup-borda-vermelha' },
        preConfirm: () => {
            const v = parseInt(document.getElementById('swal-xp-input').value);
            if (isNaN(v)) {
                Swal.showValidationMessage('Digite um número válido.');
                return false;
            }
            return v;
        }
    });

    if (result.isConfirmed) await processarNovoXp(result.value);
};

async function processarNovoXp(novoExp) {
    const nivelPeloNovoXp = calcularNivelPorXp(novoExp);
    const nivelTotalAtual = parseInt(document.getElementById('texto-nivel-estatico').innerText) || 1;

    if (nivelPeloNovoXp <= nivelTotalAtual) {
        document.getElementById('in-exp').value = novoExp;
        await salvarCampoGenerico('pontosExp', novoExp);
        return;
    }

    const niveisGanhos = nivelPeloNovoXp - nivelTotalAtual;
    const multis = Array.isArray(window.multiclassesData) ? window.multiclassesData : [];

    let ganhos;
    if (multis.length === 0) {
        ganhos = { principal: niveisGanhos };
    } else {
        ganhos = await escolherClassesParaUpar(niveisGanhos, multis);
        if (!ganhos) return;
    }

    await salvarUpDeNivel(novoExp, ganhos);
}

async function escolherClassesParaUpar(niveisGanhos, multis) {
    const classePrincipal = document.getElementById('hidden-classe-nome')?.value || 'Classe';
    const nivelPrincipal = parseInt(document.getElementById('input-nivel').value) || 1;

    const opcoes = [{ chave: 'principal', nome: classePrincipal, nivel: nivelPrincipal }]
        .concat(multis.map((m, i) => ({ chave: String(i), nome: m.classe, nivel: parseInt(m.nivel) || 1 })));

    const selects = Array.from({ length: niveisGanhos }, (_, i) => `
        <div style="text-align: left; margin-bottom: 10px;">
            <label style="${labelStyle}">Nível ${i + 1} de ${niveisGanhos}</label>
            <select class="swal-up-classe" style="${swalInputDarkStyle}">
                ${opcoes.map(o => `<option value="${o.chave}">${o.nome} (${o.nivel}°)</option>`).join('')}
            </select>
        </div>
    `).join('');

    const result = await Swal.fire({
        title: 'Subiu de nível!',
        html: `<div style="color: #aaa; margin-bottom: 15px;">Escolha em qual classe cada nível será aplicado.</div>${selects}`,
        background: '#111',
        color: '#fff',
        allowOutsideClick: false,
        showCancelButton: true,
        confirmButtonText: 'Confirmar',
        cancelButtonText: 'Cancelar',
        confirmButtonColor: '#890000',
        cancelButtonColor: '#333',
        customClass: { popup: 'popup-borda-vermelha' },
        preConfirm: () => {
            const ganhos = {};
            document.querySelectorAll('.swal-up-classe').forEach(sel => {
                ganhos[sel.value] = (ganhos[sel.value] || 0) + 1;
            });
            return ganhos;
        }
    });

    return result.isConfirmed ? result.value : null;
}

async function salvarUpDeNivel(novoExp, ganhos) {
    const classePrincipal = document.getElementById('hidden-classe-nome')?.value || '';
    const con = parseInt(document.getElementById('span-attr-constituicao').innerText) || 0;
    const clamp = (v, min, max) => Math.min(Math.max(v, min), max);

    const multis = (Array.isArray(window.multiclassesData) ? window.multiclassesData : [])
        .map(m => ({ ...m, classe: String(m.classe), nivel: parseInt(m.nivel) || 1 }));

    const nivelPrincipalNovo = (parseInt(document.getElementById('input-nivel').value) || 1) + (ganhos.principal || 0);
    multis.forEach((m, i) => { m.nivel += ganhos[String(i)] || 0; });

    const nivelTotalNovo = nivelPrincipalNovo + multis.reduce((soma, m) => soma + m.nivel, 0);

    let variacaoVida = 0, variacaoPM = 0;
    const somarClasse = (g, qtd) => {
        if (!g || !qtd) return;
        variacaoVida += ganhoVidaPorNivelEfetivo(g.vpn, con) * qtd;
        variacaoPM += g.mpn * qtd;
    };
    somarClasse(obterGanhoClasse(classePrincipal, { principal: true }), ganhos.principal);
    multis.forEach((m, i) => somarClasse(obterGanhoClasse(m.classe, { mc: m }), ganhos[String(i)]));

    const vidaMaxAntiga = lerMaximo('vida');
    const pmMaxAntigo = lerMaximo('mana');

    let vidaAtualAntiga = parseInt(document.getElementById('in-vida-atual').value);
    if (isNaN(vidaAtualAntiga)) vidaAtualAntiga = vidaMaxAntiga;
    let pmAtualAntigo = parseInt(document.getElementById('in-mana-atual').value);
    if (isNaN(pmAtualAntigo)) pmAtualAntigo = pmMaxAntigo;

    const vidaTotal = vidaMaxAntiga + variacaoVida;
    const pmTotal = pmMaxAntigo + variacaoPM;

    const dano = vidaMaxAntiga - vidaAtualAntiga;
    const gastoPm = pmMaxAntigo - pmAtualAntigo;

    const novaVidaAtual = clamp(vidaTotal - dano, 0, vidaTotal);
    const novoPmAtual = clamp(pmTotal - gastoPm, 0, pmTotal);

    const inVidaMax = document.getElementById('in-vida-max');
    inVidaMax.value = vidaTotal;
    inVidaMax.dataset.oldMax = vidaTotal;
    document.getElementById('in-vida-atual').value = novaVidaAtual;

    const inManaMax = document.getElementById('in-mana-max');
    inManaMax.value = pmTotal;
    inManaMax.dataset.oldMax = pmTotal;
    document.getElementById('in-mana-atual').value = novoPmAtual;

    document.getElementById('in-exp').value = novoExp;
    document.getElementById('texto-nivel').innerText = nivelPrincipalNovo;
    document.getElementById('input-nivel').value = nivelPrincipalNovo;
    document.getElementById('texto-nivel-estatico').innerText = nivelTotalNovo;
    window.multiclassesData = multis;

    const elMulti = document.getElementById('texto-multiclasses');
    if (elMulti) elMulti.innerText = multis.length ? multis.map(m => `${m.classe} ${m.nivel}°`).join(', ') : 'Nenhuma';

    recalcularBarrasVisuais();
    atualizarTodasAsPericias();
    if (document.getElementById('span-magia-cd')) atualizarCDMagia();

    const persoId = window.location.pathname.split('/').pop();
    try {
        await fetch(`/api/personagem/${persoId}/atualizar-status`, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({
                pontosExp: novoExp,
                nivel: String(nivelPrincipalNovo),
                multiclasses: multis,
                nivelPersonagem: String(nivelTotalNovo),
                vida: vidaTotal,
                vidaAtual: novaVidaAtual,
                pontosMecanica: pmTotal,
                pontosMecanicaAtual: novoPmAtual
            })
        });
        Swal.fire({
            icon: 'success',
            title: `Nível ${nivelTotalNovo}!`,
            background: '#111',
            color: '#fff',
            showConfirmButton: false,
            timer: 1500,
            customClass: { popup: 'popup-borda-vermelha' }
        });
    } catch (error) {
        console.error('Erro ao salvar up de nível:', error);
    }
}

window.abrirModalMulticlasses = async function() {
    if (!window.podeEditar) return;

    const classesRPG = window.classesRPG || {};
    const hbClasses = usaHomebrewAgora() ? coletarHomebrewsPorTipo('Classe') : {};
    const classePrincipal = document.getElementById('hidden-classe-nome')?.value || '';
    const nivelPrincipal = () => parseInt(document.getElementById('input-nivel').value) || 1;

    const todasClasses = [
        ...Object.keys(classesRPG).filter(c => c !== 'Truques'),
        ...Object.keys(hbClasses).filter(n => !classesRPG[n])
    ];

    const lista = (Array.isArray(window.multiclassesData) ? window.multiclassesData : [])
        .map(m => ({ ...m, classe: String(m.classe), nivel: parseInt(m.nivel) || 1, salvo: true }));

    const somaOutras = (mc) => lista.filter(m => m !== mc).reduce((s, m) => s + (parseInt(m.nivel) || 0), 0);
    const nivelTotal = () => nivelPrincipal() + lista.reduce((s, m) => s + (parseInt(m.nivel) || 0), 0);

    const render = () => {
        const box = document.getElementById('multi-lista');
        const btnAdd = document.getElementById('multi-btn-add');
        if (!box) return;
        box.innerHTML = '';

        if (!lista.length) {
            box.innerHTML = '<p style="color:#888; font-style:italic; text-align:center;">Nenhuma multiclasse adicionada.</p>';
        }

        lista.forEach((mc, idx) => {
            const row = document.createElement('div');
            row.style.cssText = 'display:flex; gap:10px; align-items:center; background:#1a1a1a; border:1px solid #890000; border-radius:8px; padding:10px; margin-bottom:10px;';

            const colClasse = document.createElement('div');
            colClasse.style.flex = '3';
            if (mc.salvo) {
                colClasse.innerHTML = `<strong style="color:#fff; text-transform:uppercase;">${mc.classe}</strong>`;
            } else {
                const sel = document.createElement('select');
                sel.style.cssText = swalInputDarkStyle;
                const opcoes = todasClasses.filter(c => c !== classePrincipal && !lista.some(m => m !== mc && m.classe === c));
                if (!opcoes.includes(mc.classe)) opcoes.push(mc.classe);
                sel.innerHTML = mapOptions(opcoes, mc.classe);
                sel.onchange = () => { mc.classe = sel.value; };
                colClasse.appendChild(sel);
            }

            const colNivel = document.createElement('div');
            colNivel.style.flex = '2';
            const selNivel = document.createElement('select');
            selNivel.style.cssText = swalInputDarkStyle;
            const limite = Math.max(1, 20 - nivelPrincipal() - somaOutras(mc), mc.nivel);
            selNivel.innerHTML = Array.from({ length: limite }, (_, i) => i + 1)
                .map(n => `<option value="${n}" ${n === mc.nivel ? 'selected' : ''}>${n}°</option>`).join('');
            selNivel.onchange = () => { mc.nivel = parseInt(selNivel.value) || 1; render(); };
            colNivel.appendChild(selNivel);

            row.appendChild(colClasse);
            row.appendChild(colNivel);

            if (!mc.salvo) {
                const btnX = document.createElement('button');
                btnX.type = 'button';
                btnX.innerHTML = '<i class="fa-solid fa-xmark"></i>';
                btnX.style.cssText = 'background:none; border:none; color:#890000; font-size:1.2rem; cursor:pointer;';
                btnX.onclick = () => { lista.splice(idx, 1); render(); };
                row.appendChild(btnX);
            }
            box.appendChild(row);
        });

        if (btnAdd) btnAdd.style.display = nivelTotal() < 20 ? 'block' : 'none';
    };

    const result = await Swal.fire({
        title: 'Multiclasses',
        width: '600px',
        html: `
            <div id="multi-lista" style="text-align:left; max-height:50vh; overflow-y:auto;"></div>
            <button type="button" id="multi-btn-add"
                style="margin-top:10px; background:#890000; color:#fff; border:none; padding:10px 18px; border-radius:4px; font-weight:bold; cursor:pointer;">
                Adicionar Nova Classe
            </button>
        `,
        background: '#111',
        color: '#fff',
        allowOutsideClick: false,
        showCancelButton: true,
        confirmButtonText: 'Salvar',
        cancelButtonText: 'Cancelar',
        confirmButtonColor: '#890000',
        cancelButtonColor: '#444',
        customClass: { popup: 'popup-borda-vermelha' },
        didOpen: () => {
            render();
            document.getElementById('multi-btn-add').onclick = () => {
                const livre = todasClasses.find(c => c !== classePrincipal && !lista.some(m => m.classe === c));
                if (!livre) { Swal.showValidationMessage('Não há mais classes disponíveis!'); return; }
                lista.push({ classe: livre, nivel: 1, salvo: false });
                render();
            };
        },
        preConfirm: () => {
            if (nivelTotal() > 20) {
                Swal.showValidationMessage('O nível total não pode passar de 20.');
                return false;
            }
            return true;
        }
    });

    if (!result.isConfirmed) return;

    try {
        await salvarMulticlasses(lista, hbClasses);
    } catch (err) {
        console.error('Erro ao salvar multiclasses:', err);
        Swal.fire({ icon: 'error', title: 'Erro ao salvar', background: '#111', color: '#fff', customClass: { popup: 'popup-borda-vermelha' } });
    }
};

async function salvarMulticlasses(lista, hbClasses) {
    const con = parseInt(document.getElementById('span-attr-constituicao').innerText) || 0;
    const nivelPrincipal = parseInt(document.getElementById('input-nivel').value) || 1;
    const antigas = Array.isArray(window.multiclassesData) ? window.multiclassesData : [];
    const campos = {};
    let variacaoVida = 0, variacaoPM = 0;
    let adicionouHabilidades = false;

    lista.forEach(mc => marcarHomebrewNaMulticlasse(mc, hbClasses));

    lista.forEach(mc => {
        const antiga = antigas.find(m => String(m.classe) === mc.classe);

        if (!antiga) {
            const dadosClasse = (window.classesRPG || {})[mc.classe];
            if (dadosClasse && dadosClasse.habilidadesIniciais) {
                Object.entries(dadosClasse.habilidadesIniciais).forEach(([nomeHab, desc]) => {
                    if (nomeHab === '_gavetas') return;
                    campos[cam('habilidades', nomeHab)] = {
                        descricao: `<p>${String(desc).replace(/\n/g, '<br>')}</p>`,
                        tag: mc.classe
                    };
                    adicionouHabilidades = true;
                });
            } else if (mc.homebrew === true) {
                const hbHabs = hbClasses[mc.classe]?.habilidades;
                if (Array.isArray(hbHabs)) {
                    hbHabs.forEach(h => {
                        const nomeHab = String(h?.nome || '').trim();
                        if (!nomeHab || nomeHab === '_gavetas') return;
                        campos[cam('habilidades', nomeHab)] = {
                            descricao: String(h.descricao || ''),
                            tag: mc.classe
                        };
                        adicionouHabilidades = true;
                    });
                }
            }
        }

        const nivelAntigo = antiga ? (parseInt(antiga.nivel) || 0) : 0;
        const dif = mc.nivel - nivelAntigo;
        if (dif !== 0) {
            const g = obterGanhoClasse(mc.classe, { mc });
            if (g) {
                variacaoVida += ganhoVidaPorNivelEfetivo(g.vpn, con) * dif;
                variacaoPM += g.mpn * dif;
            }
        }
    });

    const clamp = (v, min, max) => Math.min(Math.max(v, min), max);

    const vidaMaxAntiga = lerMaximo('vida');
    const pmMaxAntigo = lerMaximo('mana');
    let vidaAtualAntiga = parseInt(document.getElementById('in-vida-atual').value);
    if (isNaN(vidaAtualAntiga)) vidaAtualAntiga = vidaMaxAntiga;
    let pmAtualAntigo = parseInt(document.getElementById('in-mana-atual').value);
    if (isNaN(pmAtualAntigo)) pmAtualAntigo = pmMaxAntigo;

    const novaVidaMax = Math.max(1, vidaMaxAntiga + variacaoVida);
    const novoPmMax = Math.max(1, pmMaxAntigo + variacaoPM);
    const novaVidaAtual = clamp(vidaAtualAntiga + variacaoVida, 0, novaVidaMax);
    const novoPmAtual = clamp(pmAtualAntigo + variacaoPM, 0, novoPmMax);

    const somaMulti = lista.reduce((s, m) => s + (parseInt(m.nivel) || 0), 0);
    const nivelTotalFinal = nivelPrincipal + somaMulti;
    const paraSalvar = lista.map(({ salvo, ...resto }) => resto);

    campos.multiclasses = paraSalvar;
    campos.vida = novaVidaMax;
    campos.vidaAtual = novaVidaAtual;
    campos.pontosMecanica = novoPmMax;
    campos.pontosMecanicaAtual = novoPmAtual;
    campos.nivel = String(nivelPrincipal);
    campos.nivelPersonagem = String(nivelTotalFinal);

    await salvarCamposPersonagem(campos);

    const inVidaMax = document.getElementById('in-vida-max');
    inVidaMax.value = novaVidaMax;
    inVidaMax.dataset.oldMax = novaVidaMax;
    document.getElementById('in-vida-atual').value = novaVidaAtual;

    const inManaMax = document.getElementById('in-mana-max');
    inManaMax.value = novoPmMax;
    inManaMax.dataset.oldMax = novoPmMax;
    document.getElementById('in-mana-atual').value = novoPmAtual;

    document.getElementById('texto-nivel-estatico').innerText = nivelTotalFinal;
    window.multiclassesData = paraSalvar;
    document.getElementById('texto-multiclasses').innerText = paraSalvar.length
        ? paraSalvar.map(m => `${m.classe} ${m.nivel}°`).join(', ')
        : 'Nenhuma';

    recalcularBarrasVisuais();
    atualizarTodasAsPericias();
    if (document.getElementById('span-magia-cd')) atualizarCDMagia();
    if (adicionouHabilidades) await recarregarAbaDinamicamente('aba-habilidades');

    Swal.fire({
        icon: 'success', title: 'Multiclasses salvas!', background: '#111', color: '#fff',
        showConfirmButton: false, timer: 1500, customClass: { popup: 'popup-borda-vermelha' }
    });
}