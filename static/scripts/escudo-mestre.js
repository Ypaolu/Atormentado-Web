const db = firebase.firestore();
let quill;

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
            let detalheStr = `${sinalStr} [${rolagens.join(', ')}]`;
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

window.rolarRapido = function(campId, nomeUser, expressao, nomeRolagem) {
    document.getElementById('input-dado-custom').value = expressao;
    rolarDadoCustom(campId, nomeUser, nomeRolagem || expressao);
};

window.promptNovoDado = async function(campId) {
    const { value: formValues } = await Swal.fire({
        title: 'Novo Dado Personalizado',
        html:
            '<input id="swal-nome" class="swal2-input" placeholder="Nome (Ex: Ataque Espada)">' +
            '<input id="swal-expr" class="swal2-input" placeholder="Rolagem (Ex: 1d20+7)">',
        background: '#111',
        showCancelButton: true,
        confirmButtonText: 'Salvar Dado',
        cancelButtonText: 'Cancelar',
        confirmButtonColor: '#890000',
        cancelButtonColor: '#333',
        preConfirm: () => {
            return {
                nome: document.getElementById('swal-nome').value,
                expr: document.getElementById('swal-expr').value
            }
        }
    });

    if (formValues && formValues.nome && formValues.expr) {
        await db.collection('campanhas').doc(campId).update({
            dadosPersonalizados: firebase.firestore.FieldValue.arrayUnion(formValues)
        });
    }
};

window.editarDadoCustom = async function(campId, nomeAntigo, exprAntiga) {
    const { value: formValues } = await Swal.fire({
        title: 'Editar Dado',
        html:
            `<input id="swal-nome" class="swal2-input" placeholder="Nome" value="${nomeAntigo}">` +
            `<input id="swal-expr" class="swal2-input" placeholder="Rolagem" value="${exprAntiga}">`,
        background: '#111',
        showCancelButton: true,
        confirmButtonText: 'Salvar Alterações',
        cancelButtonText: 'Cancelar',
        confirmButtonColor: '#890000',
        cancelButtonColor: '#333',
        preConfirm: () => {
            return {
                nome: document.getElementById('swal-nome').value,
                expr: document.getElementById('swal-expr').value
            }
        }
    });

    if (formValues && formValues.nome && formValues.expr) {
        const docRef = db.collection('campanhas').doc(campId);
        await docRef.update({
            dadosPersonalizados: firebase.firestore.FieldValue.arrayRemove({nome: nomeAntigo, expr: exprAntiga})
        });
        await docRef.update({
            dadosPersonalizados: firebase.firestore.FieldValue.arrayUnion(formValues)
        });
    }
};

window.apagarDadoCustom = async function(campId, nome, expr) {
    const result = await Swal.fire({
        title: 'Apagar Dado?',
        text: `Remover o dado "${nome}"?`,
        icon: 'warning',
        background: '#111',
        showCancelButton: true,
        confirmButtonText: 'Sim, Apagar!',
        cancelButtonText: 'Cancelar',
        confirmButtonColor: '#890000',
        cancelButtonColor: '#333'
    });

    if (result.isConfirmed) {
        await db.collection('campanhas').doc(campId).update({
            dadosPersonalizados: firebase.firestore.FieldValue.arrayRemove({nome: nome, expr: expr})
        });
    }
};

window.resetarHistorico = async function(campId) {
    const result = await Swal.fire({
        title: 'Apagar Histórico?',
        icon: 'warning',
        background: '#111',
        showCancelButton: true,
        confirmButtonText: 'Sim, limpar!',
        cancelButtonText: 'Fechar',
        confirmButtonColor: '#890000',
        cancelButtonColor: '#333',
    });

    if (result.isConfirmed) {
        await db.collection('campanhas').doc(campId).update({ historicoRolagens: [] });
    }
};

async function rolarDadoCustom(campId, nomeUsuario, nomeRolagem) {
    const input = document.getElementById('input-dado-custom');
    const expressao = input.value;
    if (!expressao) return;

    try {
        const resultado = interpretarRolagem(expressao);
        const agora = new Date();
        
        const dataStr = `${String(agora.getDate()).padStart(2, '0')}/${String(agora.getMonth() + 1).padStart(2, '0')}/${agora.getFullYear()} ${String(agora.getHours()).padStart(2, '0')}:${String(agora.getMinutes()).padStart(2, '0')}:${String(agora.getSeconds()).padStart(2, '0')}`;
        
        const pacote = {
            nome: nomeRolagem,
            personagem: nomeUsuario,   
            detalhes: `${expressao}: ${resultado.textoFinal}`,
            timestamp: dataStr
        };

        input.value = '';

        await db.collection('campanhas').doc(campId).update({
            historicoRolagens: firebase.firestore.FieldValue.arrayUnion(pacote)
        });

    } catch (e) {
        Swal.fire('Erro!', 'Formato inválido. Use 1d20+5 ou 3d20k1', 'error');
    }
}

function iniciarRadarDeStatus(campId) {

    db.collection('personagens')
      .where('campanha', '==', campId)
      .onSnapshot((snapshot) => {
          snapshot.docChanges().forEach((change) => {
              if (change.type === 'modified') {
                  atualizarBarrasNaTela(change.doc.id, change.doc.data());
              }
          });
      }, (error) => {
          console.error("Erro no Radar do Firebase:", error);
      });
}

function iniciarRadarDaCampanha(campId) {
    db.collection('campanhas').doc(campId).onSnapshot((doc) => {
        if (!doc.exists) return;
        const data = doc.data();
        
        let historico = data.historicoRolagens || [];
        if (historico.length >= 50) {
            db.collection('campanhas').doc(campId).update({ historicoRolagens: [] });
            Swal.fire({
                toast: true, position: 'top-end', icon: 'info', title: 'Histórico resetado (Limite de 50 atingido)', showConfirmButton: false, timer: 3000
            });
            return; 
        }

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

        const container = document.getElementById('container-historico');
        container.innerHTML = '';
        
        historico.forEach(rol => {
            let horaExibicao = rol.timestamp;
            
            if (typeof rol.timestamp === 'object' && rol.timestamp !== null) {
                let dataObj;
                if (typeof rol.timestamp.toDate === 'function') {
                    dataObj = rol.timestamp.toDate();
                } else if (rol.timestamp.seconds) {
                    dataObj = new Date(rol.timestamp.seconds * 1000);
                }
                
                if (dataObj) {
                    horaExibicao = `${String(dataObj.getDate()).padStart(2, '0')}/${String(dataObj.getMonth() + 1).padStart(2, '0')}/${dataObj.getFullYear()} ${String(dataObj.getHours()).padStart(2, '0')}:${String(dataObj.getMinutes()).padStart(2, '0')}:${String(dataObj.getSeconds()).padStart(2, '0')}`;
                } else {
                    horaExibicao = 'Data Inválida';
                }
            }

            const html = `
                <div class="rolagem-item">
                    <span class="user-historico">${rol.personagem}</span>
                    <div class="rolagem-box">
                        <strong class="personagem-historico">${rol.nome}</strong>
                        <p class="detalhe-historico">${rol.detalhes}</p>
                    </div>
                    <span class="time-historico">${horaExibicao}</span>
                </div>`;
            container.insertAdjacentHTML('beforeend', html);
        });
        
        container.scrollTop = container.scrollHeight;

        const gridCustom = document.getElementById('grid-dados-personalizados');
        const customDados = data.dadosPersonalizados || [];
        gridCustom.innerHTML = '';
        
        customDados.forEach(d => {
            const card = document.createElement('div');
            card.className = 'card-dado-custom';
            
            card.innerHTML = `
                <div class="dado-info-topo">
                    <div class="dado-info-text">
                        <strong>${d.nome}</strong>
                        <small>Rolagem: ${d.expr}</small>
                    </div>
                    <button class="btn-rolar-card-mini" onclick="rolarRapido('${campId}', 'Mestre', '${d.expr}', '${d.nome}')" title="Rolar Dado">
                        <i class="fa-solid fa-dice-d20"></i>
                    </button>
                </div>
                <div class="dado-acoes-mini">
                    <button class="btn-acao-texto edit" onclick="editarDadoCustom('${campId}', '${d.nome}', '${d.expr}')">Editar</button>
                    <button class="btn-acao-texto delete" onclick="apagarDadoCustom('${campId}', '${d.nome}', '${d.expr}')">Apagar</button>
                </div>
            `;
            gridCustom.appendChild(card);
        });

    });
}

function atualizarBarrasNaTela(idPersonagem, data) {
    if (!document.getElementById(`barra-vida-${idPersonagem}`)) return;

    let hpAtual = data.vidaAtual || 0;
    let hpMax = data.vida || 1;
    let pctHp = 0;
    let hpExibicaoMax = hpMax;
    let corBarraVida = '#890000';
    let labelVida = 'Vida';

    if (hpAtual <= 0) {
        let limiteMorte = Math.max(10, Math.ceil(hpMax / 2));
        hpExibicaoMax = `-${limiteMorte}`;
        pctHp = Math.min(100, (Math.abs(hpAtual) / limiteMorte) * 100);
        corBarraVida = '#550000';
        labelVida = 'Morrendo';
    } else {
        pctHp = Math.max(0, Math.min(100, (hpAtual / hpMax) * 100));
    }

    document.getElementById(`barra-vida-${idPersonagem}`).style.background = `linear-gradient(90deg, ${corBarraVida} ${pctHp}%, #222 ${pctHp}%)`;
    document.getElementById(`txt-vida-atual-${idPersonagem}`).textContent = hpAtual;
    document.getElementById(`txt-vida-label-${idPersonagem}`).textContent = labelVida;
    document.getElementById(`txt-vida-max-${idPersonagem}`).textContent = hpExibicaoMax;

    let hpTemp = data.vidaTemp || 0;
    let boxVidaTemp = document.getElementById(`box-vida-temp-${idPersonagem}`);
    boxVidaTemp.textContent = hpTemp;
    if (hpTemp > 0) {
        boxVidaTemp.className = 'box-temp-vida preenchido';
    } else {
        boxVidaTemp.className = 'box-temp-vida vazio';
    }

    let manaAtual = data.pontosMecanicaAtual || 0;
    let manaMax = data.pontosMecanica || 1;
    let pctMana = Math.max(0, Math.min(100, (manaAtual / manaMax) * 100));

    document.getElementById(`barra-mana-${idPersonagem}`).style.background = `linear-gradient(90deg, #004489 ${pctMana}%, #222 ${pctMana}%)`;
    document.getElementById(`txt-mana-atual-${idPersonagem}`).textContent = manaAtual;
    document.getElementById(`txt-mana-max-${idPersonagem}`).textContent = manaMax;

    let manaTemp = data.pontosMecanicaTemp || 0;
    let boxManaTemp = document.getElementById(`box-mana-temp-${idPersonagem}`);
    boxManaTemp.textContent = manaTemp;
    if (manaTemp > 0) {
        boxManaTemp.className = 'box-temp-mana preenchido';
    } else {
        boxManaTemp.className = 'box-temp-mana vazio';
    }

    let condicoes = data.condicoes || [];
    
    let defesaBase = data.defesa?.defesa || 10;
    let penalidadesDefesa = { "Desprevenido": -5, "Indefeso": -10, "Vulnerável": -2 };
    let maiorPenalidade = 0;
    condicoes.forEach(cond => {
        if (penalidadesDefesa[cond] !== undefined && penalidadesDefesa[cond] < maiorPenalidade) {
            maiorPenalidade = penalidadesDefesa[cond];
        }
    });
    let defesaFinal = defesaBase + maiorPenalidade;

    let baseStr = data.deslocamento ? data.deslocamento.toString() : '9m';
    let desBase = parseFloat(baseStr.replace('m', '')) || 9.0;
    let desFinal = desBase;

    if (condicoes.includes('Imóvel')) {
        desFinal = 0;
    } else if (condicoes.includes('Caído')) {
        desFinal = 1.5;
    } else {
        let desLento = condicoes.includes('Lento') ? (desBase / 2) : desBase;
        let desCarga = condicoes.includes('Sobrecarregado') ? (desBase - 3) : desBase;
        desFinal = Math.min(desLento, desCarga);
        let frac = desFinal % 1;
        if (frac !== 0.5 && frac !== 0) desFinal = Math.floor(desFinal);
    }
    if (desFinal < 0) desFinal = 0;
    let desTexto = (desFinal % 1 === 0 ? desFinal.toString() : desFinal.toFixed(1)) + 'm';

    let elDef = document.getElementById(`txt-defesa-${idPersonagem}`);
    let elDes = document.getElementById(`txt-desloc-${idPersonagem}`);
    if (elDef) elDef.textContent = `Defesa: ${defesaFinal}`;
    if (elDes) elDes.textContent = `Desloc: ${desTexto}`;

    let attrs = data.atributos || {};
    let valAtributos = {
        forca: attrs['força'] ?? attrs['forca'] ?? 0,
        destreza: attrs['destreza'] ?? 0,
        constituicao: attrs['constituição'] ?? attrs['constituicao'] ?? 0,
        inteligencia: attrs['inteligência'] ?? attrs['inteligencia'] ?? 0,
        sabedoria: attrs['sabedoria'] ?? 0,
        carisma: attrs['carisma'] ?? 0
    };

    for (let key in valAtributos) {
        let elAttr = document.getElementById(`attr-${key}-${idPersonagem}`);
        if (elAttr) elAttr.textContent = valAtributos[key];
    }
}

window.salvarAnotacoes = async function(campId) {
    const texto = quill.root.innerHTML;
    const btn = document.querySelector('.btn-salvar-anotacao');
    
    const originalHtml = btn.innerHTML;
    btn.innerHTML = '<i class="fa-solid fa-spinner fa-spin"></i> Salvando...';
    btn.disabled = true;

    try {
        await db.collection('campanhas').doc(campId).update({
            anotacoes: texto
        });

        Swal.fire({
            toast: true,
            position: 'top-end',
            icon: 'success',
            title: 'Anotações salvas!',
            showConfirmButton: false,
            timer: 2000,
            background: '#111',
            color: '#fff'
        });

    } catch (error) {
        console.error("Erro ao salvar anotações:", error);
        Swal.fire('Erro!', 'Não foi possível salvar as anotações.', 'error');
    } finally {
        btn.innerHTML = originalHtml;
        btn.disabled = false;
    }
};