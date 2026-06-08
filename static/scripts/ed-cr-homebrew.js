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

function adicionarItemDinamico() {
    const categoria = document.getElementById('categoriaSelect').value;
    const container = document.getElementById('container-lista-dinamica');
    const div = document.createElement('div');
    div.className = 'sub-item-form item-dinamico';
    
    const isOrigem = (categoria === 'origens');
    const optionsPericia = LISTA_PERICIAS.map(p => `<option value="${p}">${p}</option>`).join('');

    div.innerHTML = `
        <div class="beneficio-header" style="display: flex; gap: 10px; margin-bottom: 10px;">
            <select name="poder_tipo[]" class="select-tipo-beneficio" onchange="toggleCamposDinamicos(this)" 
                    style="width: 130px; display: ${isOrigem ? 'block' : 'none'};">
                <option value="habilidade">Habilidade</option>
                <option value="pericia">Perícia</option>
            </select>
            
            <input type="text" name="poder_nome[]" placeholder="Nome" style="flex: 1;">
            
            <select name="poder_pericia[]" class="select-pericia" style="display: none; flex: 1;">
                <option value="" disabled selected>Selecione uma perícia</option>
                ${optionsPericia}
            </select>

            <button type="button" onclick="this.parentElement.parentElement.remove()" class="btn-delete-item">
                <i class="fa-solid fa-trash"></i>
            </button>
        </div>
        <div class="wrapper-desc-dinamica">
            <input type="hidden" name="poder_desc[]" value="">
            <div class="editor-rico"></div>
        </div>
    `;
    container.appendChild(div);
    
    const novoEditor = div.querySelector('.editor-rico');
    inicializarEditorRico(novoEditor);
    
    const novoSelect = div.querySelector('.select-tipo-beneficio');
    toggleCamposDinamicos(novoSelect);
}

function addDevoto() {
    const container = document.getElementById('lista-devotos');
    const div = document.createElement('div');
    div.className = 'sub-item-form devoto-item';
    div.innerHTML = `
        <div style="display: flex; gap: 10px; align-items: center;">
            <select name="devoto_tipo[]" style="width: 150px;">
                <option value="Raça">Raça</option>
                <option value="Classe">Classe</option>
            </select>
            <input type="text" name="devoto_nome[]" placeholder="Ex: Humano ou Guerreiro">
            <button type="button" onclick="this.parentElement.parentElement.remove()" class="btn-delete-item">
                <i class="fa-solid fa-trash"></i>
            </button>
        </div>
    `;
    container.appendChild(div);
}

function toggleCamposDinamicos(selectElement) {
    if (!selectElement) return;
    
    const pai = selectElement.closest('.item-dinamico');
    if (!pai) return;

    const inputNome = pai.querySelector('input[name="poder_nome[]"]');
    const selectPericia = pai.querySelector('.select-pericia');
    const wrapperDesc = pai.querySelector('.wrapper-desc-dinamica'); 
    const inputHiddenDesc = pai.querySelector('input[name="poder_desc[]"]');

    const valor = selectElement.value.toLowerCase();

    if (valor === "pericia") {
        if(inputNome) { inputNome.style.display = "none"; inputNome.disabled = true; }
        if(wrapperDesc) { wrapperDesc.style.display = "none"; }
        if(inputHiddenDesc) { inputHiddenDesc.disabled = true; }
        
        if(selectPericia) { selectPericia.style.display = "block"; selectPericia.disabled = false; }
    } else {
        if(inputNome) { inputNome.style.display = "block"; inputNome.disabled = false; }
        if(wrapperDesc) { wrapperDesc.style.display = "block"; }
        if(inputHiddenDesc) { inputHiddenDesc.disabled = false; }
        
        if(selectPericia) { selectPericia.style.display = "none"; selectPericia.disabled = true; }
    }
}

document.addEventListener('DOMContentLoaded', function() {
    setTimeout(() => {
        const todosSelects = document.querySelectorAll('.select-tipo-beneficio');
        todosSelects.forEach(sel => {
            toggleCamposDinamicos(sel);
        });
    }, 100);
});

function sincronizarPericias() {
    const marcadasTreinadas = Array.from(document.querySelectorAll('.check-treinada:checked'))
                                   .map(el => el.value);

    document.querySelectorAll('.pericia-opcional-label').forEach(label => {
        const nomePericia = label.getAttribute('data-pericia');
        const checkboxOpcional = label.querySelector('.check-opcional');

        if (marcadasTreinadas.includes(nomePericia)) {
            label.style.display = 'none';
            checkboxOpcional.checked = false;
        } else {
            label.style.display = 'flex';
        }
    });
}

document.addEventListener('DOMContentLoaded', sincronizarPericias);

function atualizarInterface() {
    const catSelect = document.getElementById('categoriaSelect');
    if (!catSelect) return;
    const categoria = catSelect.value;

    const camposMagia = document.getElementById('campos-magia');
    const camposItem = document.getElementById('campos-item');
    const camposHabilidade = document.getElementById('campos-habilidade');
    const camposRaca = document.getElementById('campos-raca');
    const camposClasse = document.getElementById('campos-classe');

    const secaoLista = document.getElementById('secao-lista-dinamica');
    const containerDesc = document.getElementById('containerDesc');
    const titulo = document.getElementById('titulo-dinamico');
    const btnAdd = document.getElementById('btn-adicionar-geral');
    
    if (camposMagia) camposMagia.style.display = (categoria === 'magias') ? 'block' : 'none';
    if (camposHabilidade) camposHabilidade.style.display = (categoria === 'habilidades') ? 'block' : 'none';
    if (camposItem) camposItem.style.display = (categoria === 'itens') ? 'block' : 'none';
    if (camposRaca) camposRaca.style.display = (categoria === 'racas') ? 'block' : 'none';
    if (camposClasse) camposClasse.style.display = (categoria === 'classes') ? 'block' : 'none';

    if (secaoLista) {
        const categoriasComLista = ['divindades', 'racas', 'classes', 'origens'];
        secaoLista.style.display = categoriasComLista.includes(categoria) ? 'block' : 'none';
    }

    document.querySelectorAll('.categoria-especifica').forEach(div => {
        div.style.display = 'none';
        div.querySelectorAll('input, select, textarea').forEach(campo => campo.disabled = true);
    });

    let idAtivo = '';
    if (categoria === 'racas') idAtivo = 'campos-raca';
    if (categoria === 'magias') idAtivo = 'campos-magia';
    if (categoria === 'habilidades') idAtivo = 'campos-habilidade';
    if (categoria === 'origens') idAtivo = 'campos-origem';
    if (categoria === 'divindades') idAtivo = 'campos-divindade';
    if (categoria === 'itens') idAtivo = 'campos-item';
    if (categoria === 'classes') idAtivo = 'campos-classe';

    if (idAtivo) {
        const divAtiva = document.getElementById(idAtivo);
        divAtiva.style.display = 'block';
        divAtiva.querySelectorAll('input, select, textarea').forEach(campo => campo.disabled = false);
    }

    if (categoria === 'magias') {
        const areaSel = document.getElementById('areaSelect');
        const areaInput = document.querySelector('input[name="tamanho"]');
        const areaPersoInput = document.getElementById('input-area-perso');
        const areaPersoLbl = document.getElementById('lbl-area-perso');
        
        if (areaSel) {
            if (areaInput) {
                areaInput.disabled = (areaSel.value === "Nenhuma");
                areaInput.style.opacity = (areaSel.value === "Nenhuma") ? "0.5" : "1";
            }
            const customArea = (areaSel.value === "Outras");
            if (areaPersoInput) areaPersoInput.style.display = customArea ? "block" : "none";
            if (areaPersoLbl) areaPersoLbl.style.display = customArea ? "block" : "none";
        }

        const durSel = document.getElementById('duracaoSelect');
        const durPersoInput = document.getElementById('input-duracao-perso');
        const durPersoLbl = document.getElementById('lbl-duracao-perso');
        if (durSel) {
            const customDur = (durSel.value === "Outras");
            if (durPersoInput) durPersoInput.style.display = customDur ? "block" : "none";
            if (durPersoLbl) durPersoLbl.style.display = customDur ? "block" : "none";
        }

        const alcSel = document.getElementById('alcanceSelect');
        const alcPersoInput = document.getElementById('input-alcance-perso');
        const alcPersoLbl = document.getElementById('lbl-alcance-perso');
        if (alcSel) {
            const customAlc = (alcSel.value === "Outros");
            if (alcPersoInput) alcPersoInput.style.display = customAlc ? "block" : "none";
            if (alcPersoLbl) alcPersoLbl.style.display = customAlc ? "block" : "none";
        }

        const exeSel = document.getElementById('execucaoSelect');
        const exePersoInput = document.getElementById('input-execucao-perso');
        const exePersoLbl = document.getElementById('lbl-execucao-perso');
        if (exeSel) {
            const customExe = (exeSel.value === "Outras");
            if (exePersoInput) exePersoInput.style.display = customExe ? "block" : "none";
            if (exePersoLbl) exePersoLbl.style.display = customExe ? "block" : "none";
        }

        const resSel = document.getElementById('resistenciaSelect');
        const resCont = document.getElementById('containerTipoResistencia');
        if (resSel && resCont) {
            const selectDentro = resCont.querySelector('select');
            if (resSel.value === 'Nenhuma') {
                resCont.style.display = 'none';
                if (selectDentro) selectDentro.disabled = true;
            } else {
                resCont.style.display = 'block';
                if (selectDentro) selectDentro.disabled = false;
            }
        }
    }

    if (categoria === 'itens') {
        const subCategoria = document.getElementById('catSelect').value;

        const todosEspecificos = camposItem.querySelectorAll('.grp-gerais, .grp-quantidade, .grp-armadura, .grp-escudo, .grp-arma');
        todosEspecificos.forEach(el => el.style.display = 'none');

        atualizarMelhoriasPorTipoItem();

        if (subCategoria === 'Gerais') {
            camposItem.querySelectorAll('.grp-gerais').forEach(el => el.style.display = 'block');
        } 
        else if (subCategoria === 'Munições') {
            camposItem.querySelectorAll('.grp-quantidade').forEach(el => el.style.display = 'block');
        }
        else if (subCategoria === 'Armas' || subCategoria === 'Escudos') {
            const selecao = subCategoria === 'Armas' ? '.grp-arma' : '.grp-escudo';
            camposItem.querySelectorAll(selecao).forEach(el => el.style.display = 'block');

            if (subCategoria === 'Armas') {
                const alcASel = document.getElementById('alcanceArmaSelect');
                const alcAPerso = document.getElementById('containerAlcanceArmaPerso');
                if (alcASel && alcAPerso) {
                    alcAPerso.style.display = (alcASel.value === "Outros") ? "block" : "none";
                }
            }
            const tpDSel = document.getElementById('tpDSelect');
            const tpDPerso = document.getElementById('containerTipoDanoPerso');
            if (tpDSel && tpDPerso) {
                tpDPerso.style.display = (tpDSel.value === "Outros") ? "block" : "none";
            }
        }
        else if (subCategoria === 'Armaduras') {
            camposItem.querySelectorAll('.grp-armadura').forEach(el => el.style.display = 'block');
        }
        else if (subCategoria === 'Escudos') {
            camposItem.querySelectorAll('.grp-escudo').forEach(el => el.style.display = 'block');
        }
    }

    if (categoria === 'habilidades') {
        const tagSel = document.getElementById('tagSelect');
        const tagPerso = document.getElementById('containerTagPersonalizada');
        if (tagSel && tagPerso) {
            tagPerso.style.display = (tagSel.value === 'Outros') ? 'block' : 'none';
        }
    }

    const secaoDevotos = document.getElementById('secao-devotos');
    if (secaoDevotos) {
        secaoDevotos.style.display = (categoria === 'divindades') ? 'block' : 'none';
    }
    const camposDivindade = document.getElementById('campos-divindade');
    if (camposDivindade) {
        camposDivindade.style.display = (categoria === 'divindades') ? 'block' : 'none';
    }

    if (titulo && btnAdd) {
        if (categoria === 'origens') {
            titulo.innerText = "Benefícios";
            btnAdd.innerText = "+ Adicionar Benefício";
        } else if (categoria === 'divindades') {
            titulo.innerText = "Poderes Concedidos";
            btnAdd.innerText = "+ Adicionar Poder Concedido";
        } else if (categoria === 'classes') {
            titulo.innerText = "Habilidades Iniciais";
            btnAdd.innerText = "+ Adicionar Habilidade";
        } else {
            titulo.innerText = "Habilidades";
            btnAdd.innerText = "+ Adicionar Habilidade";
        }
    }

    const selectsTipo = document.querySelectorAll('.select-tipo-beneficio');
    selectsTipo.forEach(sel => {
        sel.style.display = (categoria === 'origens') ? 'block' : 'none';
        toggleCamposDinamicos(sel); 
    });
}

document.addEventListener('DOMContentLoaded', atualizarInterface);

function togglePersonalizado(selectElement, containerId) {
    const container = document.getElementById(containerId);
    if (selectElement.value === 'Outros' || selectElement.value === 'Outras') {
        container.style.display = 'block';
    } else {
        container.style.display = 'none';
        container.querySelector('input').value = '';
    }
}

document.addEventListener('DOMContentLoaded', function() {
    document.querySelectorAll('.editor-rico').forEach(inicializarEditorRico);
});

function inicializarEditorRico(containerDiv) {
    const hiddenInput = containerDiv.previousElementSibling; 
    
    const quill = new Quill(containerDiv, {
        theme: 'snow',
        placeholder: 'Escreva aqui os detalhes...',
        modules: {
            toolbar: [
                ['bold', 'italic', 'underline', 'strike'], 
                [{ 'list': 'ordered'}, { 'list': 'bullet' }],
                ['clean'] 
            ]
        }
    });

    quill.on('text-change', function() {
        if (quill.getText().trim().length === 0) {
            hiddenInput.value = "";
        } else {
            hiddenInput.value = quill.root.innerHTML;
        }
    });
}

function alternarMelhoria(checkbox) {
    let regrasAutomacao = JSON.parse(checkbox.dataset.automa);

    if (!Array.isArray(regrasAutomacao)) {
        regrasAutomacao = [regrasAutomacao];
    }

    regrasAutomacao.forEach(regra => {
        const idCampoAlvo = regra.campo;      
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
                    let maxIndice = campoAlvo.options.length - 2; 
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
}

function toggleDropdownMelhorias() {
    const conteudo = document.getElementById("lista-melhorias");
    const icone = document.querySelector(".seta-melhorias");
    
    if (conteudo.style.display === "none") {
        conteudo.style.display = "grid";
        icone.classList.remove("fa-chevron-down");
        icone.classList.add("fa-chevron-up");
    } else {
        conteudo.style.display = "none";
        icone.classList.remove("fa-chevron-up");
        icone.classList.add("fa-chevron-down");
    }
}

function toggleDropdownEncantamentos() {
    const conteudo = document.getElementById("lista-encantamentos");
    const icone = document.querySelector(".seta-encantamentos");
    
    if (conteudo.style.display === "none") {
        conteudo.style.display = "grid";
        icone.classList.remove("fa-chevron-down");
        icone.classList.add("fa-chevron-up");
    } else {
        conteudo.style.display = "none";
        icone.classList.remove("fa-chevron-up");
        icone.classList.add("fa-chevron-down");
    }
}

function atualizarMelhoriasPorTipoItem() {
    const selectCategoria = document.getElementById("catSelect");
    if (!selectCategoria) return; 
    
    const tipoItemSelecionado = selectCategoria.value;
    const blocosMelhoria = document.querySelectorAll(".opcao-melhoria");

    blocosMelhoria.forEach(bloco => {
        const tiposPermitidos = bloco.dataset.tipos.split(",");
        const checkbox = bloco.querySelector(".chk-automacao");

        if (tiposPermitidos.includes(tipoItemSelecionado)) {
            bloco.style.display = "flex"; 
        } else {
            bloco.style.display = "none"; 
            
            if (checkbox.checked) {
                checkbox.checked = false;  
                alternarMelhoria(checkbox); 
            }
        }
    });
}

function atualizarMelhoriasPorTipoItem() {
    const selectCategoria = document.getElementById("catSelect");
    if (!selectCategoria) return; 
    
    const tipoItemSelecionado = selectCategoria.value; 
    let subTipoSelecionado = "";

    if (tipoItemSelecionado === "Gerais") {
        const selectSub = document.querySelector('select[name="categoriaItem"]');
        if (selectSub) {
            subTipoSelecionado = selectSub.value; 
        }
    }

    const blocosMelhoria = document.querySelectorAll(".opcao-melhoria");

    blocosMelhoria.forEach(bloco => {
        const tiposPermitidos = bloco.dataset.tipos.split(",");
        const checkbox = bloco.querySelector(".chk-automacao");

        const tipoComposto = `${tipoItemSelecionado}.${subTipoSelecionado}`; 

        const isPermitido = 
            tiposPermitidos.includes(tipoItemSelecionado) || 
            (subTipoSelecionado && tiposPermitidos.includes(subTipoSelecionado)) ||
            (subTipoSelecionado && tiposPermitidos.includes(tipoComposto));

        if (isPermitido) {
            bloco.style.display = "flex"; 
        } else {
            bloco.style.display = "none"; 
            
            if (checkbox.checked) {
                checkbox.checked = false;  
                alternarMelhoria(checkbox); 
            }
        }
    });
}

document.addEventListener("DOMContentLoaded", () => {
    atualizarMelhoriasPorTipoItem();
});

function addAprimoramento() {
    const container = document.getElementById('lista-aprimoramentos');
    const div = document.createElement('div');
    
    div.className = 'sub-item-form aprimoramento-item';
    div.style.cssText = 'display: flex; gap: 15px; align-items: flex-start;';
    
    div.innerHTML = `
        <input type="text" name="aprimoramento_custo[]" placeholder="Ex: +2 PM" style="width: 200px; flex-shrink: 0;">
        <textarea name="aprimoramento_desc[]" placeholder="Descrição do aprimoramento..." style="flex: 1; resize: vertical;"></textarea>
        <button type="button" onclick="this.closest('.aprimoramento-item').remove()" class="btn-delete-item" style="flex-shrink: 0;">
            <i class="fa-solid fa-trash"></i>
        </button>
    `;
    
    container.appendChild(div);
}

function addPoderClasse() {
    const container = document.getElementById('lista-poderes-classe');
    const div = document.createElement('div');
    
    div.className = 'sub-item-form item-dinamico';
    
    div.innerHTML = `
        <div class="beneficio-header" style="display: flex; gap: 10px; margin-bottom: 10px;">
            <input type="text" name="poder_classe_nome[]" placeholder="Nome do Poder" style="flex: 1;">
            <button type="button" onclick="this.closest('.item-dinamico').remove()" class="btn-delete-item">
                <i class="fa-solid fa-trash"></i>
            </button>
        </div>
        <div class="wrapper-desc-dinamica">
            <input type="hidden" name="poder_classe_desc[]" value="">
            <div class="editor-rico"></div>
        </div>
    `;
    
    container.appendChild(div);
    inicializarEditorRico(div.querySelector('.editor-rico'));
}