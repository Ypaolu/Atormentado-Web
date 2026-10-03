let alvoAtual = 'perfil';

function abrirModal() {
    alvoAtual = 'perfil';
    document.getElementById('modal-molduras').style.display = 'flex';
}

function abrirModalDestaque(index) {
    alvoAtual = 'destaque-' + index;
    document.getElementById('modal-molduras').style.display = 'flex';
}

function fecharModal() {
    document.getElementById('modal-molduras').style.display = 'none';
}

function selecionarMoldura(m) {
    if (alvoAtual === 'perfil') {
        document.getElementById('moldura-preview').src = '/' + m;
        document.getElementById('input-moldura').value = m;
    } else {
        let index = alvoAtual.split('-')[1];
        
        let preview = document.getElementById('preview-destaque-' + index);
        let input = document.getElementById('input-destaque-' + index);
        let slot = document.getElementById('slot-container-' + index);
        let icone = document.getElementById('icon-destaque-' + index);

        preview.src = '/' + m;
        preview.style.display = 'block';
        input.value = m;
        slot.classList.remove('vazio');
        slot.classList.add('preenchido');
        if(icone) icone.style.display = 'none';
        document.getElementById('btn-remover-' + index).style.display = 'block';
    }
    fecharModal();
}

function removerDestaque(event, index) {
    event.stopPropagation();

    document.getElementById('input-destaque-' + index).value = '';
    document.getElementById('preview-destaque-' + index).style.display = 'none';
    document.getElementById('preview-destaque-' + index).src = '';
    
    let slot = document.getElementById('slot-container-' + index);
    slot.classList.remove('preenchido');
    slot.classList.add('vazio');
    
    document.getElementById('icon-destaque-' + index).style.display = 'block';
    document.getElementById('btn-remover-' + index).style.display = 'none';
}

function mudarAba(evt, nomeAba) {
    let contents = document.getElementsByClassName("tab-content");
    for (let i = 0; i < contents.length; i++) {
        contents[i].classList.remove("active");
    }
    let tabs = document.getElementsByClassName("tab-btn");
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

function triggerFileUpload(event) {
    event.stopPropagation();
    document.getElementById('avatar-input').click();
}

function bloqueioAvatar(event) {
    event.stopPropagation();
    Swal.fire({
        icon: 'info', 
        title: 'Recurso Fechado', 
        text: 'O upload de avatar customizado está disponível apenas para apoiadores do Catarse no momento.', 
        background: '#1e1e1e', 
        color: '#fff', 
        confirmButtonColor: '#890000'
    });
}

const inputAvatar = document.getElementById('avatar-input');

if (inputAvatar) {
    document.getElementById('avatar-input').addEventListener('change', function(e) {
        const file = e.target.files[0];
        if (!file) return;

        const allowedTypes = ['image/png', 'image/jpeg', 'image/webp'];
        if (!allowedTypes.includes(file.type)) {
            Swal.fire({
                icon: 'error',
                title: 'Arquivo inválido',
                text: 'Por favor, selecione uma imagem (PNG, JPG ou WEBP).',
                background: '#1e1e1e', color: '#fff', confirmButtonColor: '#890000'
            });
            this.value = '';
            return;
        }

        if (file.size > 2 * 1024 * 1024) { 
            Swal.fire({
                icon: 'error',
                title: 'Arquivo muito grande',
                text: 'A imagem deve ter no máximo 2MB.',
                background: '#1e1e1e', color: '#fff', confirmButtonColor: '#890000'
            });
            this.value = '';
            return;
        }

        Swal.fire({
            title: 'Enviando imagem...',
            text: 'Aguarde enquanto processamos seu novo avatar.',
            background: '#1e1e1e', color: '#fff',
            allowOutsideClick: false,
            didOpen: () => {
                Swal.showLoading();
            }
        });

        const formData = new FormData();
        formData.append('avatar', file);

        fetch('/upload-avatar', {
            method: 'POST',
            body: formData
        })
        .then(response => response.json())
        .then(data => {
            if (data.status === 'sucesso') {
                const fotoUrl = data.fotoUrl;
                const imgPreview = document.getElementById('profile-preview');
                const placeholder = document.getElementById('profile-placeholder');

                if (imgPreview) {
                    imgPreview.src = fotoUrl;
                } else if (placeholder) {
                    const newImg = document.createElement('img');
                    newImg.src = fotoUrl;
                    newImg.className = 'profile-image';
                    newImg.id = 'profile-preview';
                    placeholder.parentNode.replaceChild(newImg, placeholder);
                }

                Swal.fire({
                    icon: 'success',
                    title: 'Avatar atualizado!',
                    text: 'Sua nova foto de perfil já está ativa.',
                    background: '#1e1e1e', color: '#fff', confirmButtonColor: '#890000',
                    timer: 2000, timerProgressBar: true
                }).then(() => {
                    window.location.reload();
                });
            } else {
                throw new Error(data.mensagem || 'Falha desconhecida no upload.');
            }
        })
        .catch(error => {
            console.error('Erro no upload:', error);
            Swal.fire({
                icon: 'error',
                title: 'Erro no upload',
                text: error.message || 'Houve uma falha ao enviar sua imagem. Tente novamente.',
                background: '#1e1e1e', color: '#fff', confirmButtonColor: '#890000'
            });
        })
        .finally(() => {
            this.value = ''; 
        });
    });
}

window.toggleLikePerfil = async function(hashId, btnElement) {
    const icone = btnElement.querySelector('i');
    const contadorSpan = btnElement.querySelector('.like-count');
        
    icone.style.transform = 'scale(1.2)';
    setTimeout(() => icone.style.transform = 'scale(1)', 200);

    try {
        const response = await fetch(`/api/perfil/${hashId}/like`, { method: 'POST' });
        const data = await response.json();

        if (data.liked) {
            icone.classList.remove('fa-regular');
            icone.classList.add('fa-solid');
            icone.style.color = '#890000';

            const currentUser = firebase.auth().currentUser;
            if (currentUser && currentUser.uid !== hashId) {
                const db = firebase.firestore();
                db.collection('notificacoes').add({
                    para: hashId,
                    de: currentUser.uid,
                    nomeRemetente: currentUser.displayName || 'Desconhecido',
                    tipo: 'like_perfil',
                    lida: false,
                    timestamp: firebase.firestore.FieldValue.serverTimestamp()
                }).catch(err => console.error("Erro ao criar notificação:", err));
            }

        } else {
            icone.classList.remove('fa-solid');
            icone.classList.add('fa-regular');
            icone.style.color = '#bbb';
        }
        contadorSpan.innerText = data.count;
    } catch (error) {
        console.error("Erro ao dar like no perfil:", error);
    }
};

window.toggleLikePerfil = async function(hashId, donoId, btnElement) {
    const icone = btnElement.querySelector('i');
    const contadorSpan = btnElement.querySelector('.like-count');
        
    icone.style.transform = 'scale(1.2)';
    setTimeout(() => icone.style.transform = 'scale(1)', 200);

    try {
        const response = await fetch(`/api/perfil/${hashId}/like`, { method: 'POST' });
        const data = await response.json();

        if (data.liked) {
            icone.classList.remove('fa-regular');
            icone.classList.add('fa-solid');
            icone.style.color = '#890000';

            const currentUser = firebase.auth().currentUser;
            if (currentUser && currentUser.uid !== donoId) {
                const db = firebase.firestore();
                db.collection('notificacoes').add({
                    para: donoId, 
                    de: currentUser.uid,
                    nomeRemetente: currentUser.displayName || 'Desconhecido',
                    tipo: 'like_perfil',
                    lida: false,
                    timestamp: firebase.firestore.FieldValue.serverTimestamp()
                }).catch(err => console.error("Erro ao criar notificação:", err));
            }

        } else {
            icone.classList.remove('fa-solid');
            icone.classList.add('fa-regular');
            icone.style.color = '#bbb';
        }
        contadorSpan.innerText = data.count;
    } catch (error) {
        console.error("Erro ao dar like no perfil:", error);
    }
};

const btnDiscordDesconectar = document.getElementById('btn-discord-desconectar');

if (btnDiscordDesconectar) {
    btnDiscordDesconectar.addEventListener('click', async () => {
        const confirmar = await Swal.fire({
            icon: 'warning',
            title: 'Desconectar Discord?',
            text: 'Você perderá a insígnia do Discord!',
            showCancelButton: true,
            confirmButtonText: 'Desconectar',
            cancelButtonText: 'Cancelar',
            customClass: { popup: 'popup-borda-vermelha' },
            background: '#1e1e1e', color: '#fff', confirmButtonColor: '#890000'
        });

        if (!confirmar.isConfirmed) return;

        try {
            const response = await fetch('/discord/desconectar', { method: 'POST' });
            const data = await response.json();

            if (data.status === 'sucesso') {
                Swal.fire({
                    icon: 'success',
                    title: 'Discord desconectado',
                    background: '#1e1e1e', color: '#fff', confirmButtonColor: '#890000',
                    customClass: { popup: 'popup-borda-vermelha' },
                    timer: 1500, timerProgressBar: true
                }).then(() => window.location.reload());
            } else {
                throw new Error(data.mensagem || 'Erro desconhecido.');
            }
        } catch (error) {
            Swal.fire({
                icon: 'error',
                title: 'Erro ao desconectar',
                text: error.message,
                background: '#1e1e1e', color: '#fff', confirmButtonColor: '#890000'
            });
        }
    });
}

function abrirModalTitulo() {
    document.getElementById('modal-titulo-principal').style.display = 'flex';
}
function fecharModalTitulo() {
    document.getElementById('modal-titulo-principal').style.display = 'none';
}

const btnEscolherTitulo = document.getElementById('btn-escolher-titulo');
if (btnEscolherTitulo) {
    btnEscolherTitulo.addEventListener('click', abrirModalTitulo);
}

function atualizarPreviewTitulo(titulo, cor) {
    const area = document.getElementById('titulo-principal-area');
    if (!area) return;

    if (titulo) {
        area.innerHTML = `<button type="button" id="btn-escolher-titulo" class="titulo-principal-destaque titulo-principal-clicavel" style="--cor-titulo: ${cor};" title="Clique para trocar o título principal">${titulo}</button>`;
    } else {
        area.innerHTML = `<button type="button" id="btn-escolher-titulo" class="btn-titulo-principal-select" title="Escolher título principal">Título Principal</button>`;
    }

    document.getElementById('btn-escolher-titulo').addEventListener('click', abrirModalTitulo);
}

document.querySelectorAll('input[name="titulo-radio"]').forEach(radio => {
    radio.addEventListener('change', () => {
        const titulo = radio.value;
        document.getElementById('input-titulo-ativo').value = titulo;
        const cor = document.getElementById('input-cor-titulo').value;
        atualizarPreviewTitulo(titulo, cor);
    });
});

const inputCorTitulo = document.getElementById('input-cor-titulo');
if (inputCorTitulo) {
    inputCorTitulo.addEventListener('input', () => {
        const cor = inputCorTitulo.value;
        document.getElementById('input-titulo-cor').value = cor;
        const tituloAtual = document.getElementById('input-titulo-ativo').value;
        if (tituloAtual) atualizarPreviewTitulo(tituloAtual, cor);
    });
}

let alvoTituloSlot = null;

function getTitulosSelecionadosSlots() {
    return Array.from(document.querySelectorAll('input[name="titulosPublicos[]"]')).map(el => el.value).filter(v => v);
}

function selecionarTituloSlotDireto(index, titulo) {
    const input = document.getElementById('input-titulo-slot-' + index);
    const textoEl = document.getElementById('slot-titulo-texto-' + index);
    const slot = document.getElementById('slot-titulo-container-' + index);
    const icone = document.getElementById('icon-titulo-' + index);
    const btnRemover = document.getElementById('btn-remover-titulo-' + index);

    input.value = titulo;
    textoEl.textContent = titulo;

    if (titulo) {
        slot.classList.remove('vazio');
        slot.classList.add('preenchido');
        icone.style.display = 'none';
        btnRemover.style.display = 'block';
    } else {
        slot.classList.remove('preenchido');
        slot.classList.add('vazio');
        icone.style.display = 'block';
        btnRemover.style.display = 'none';
    }
}

function abrirModalTituloSlot(index) {
    alvoTituloSlot = index;
    const container = document.getElementById('slots-titulos-secundarios');
    const todosTitulos = JSON.parse(container.dataset.titulosDisponiveis || '[]');
    const tituloAtivo = container.dataset.tituloAtivo || '';
    const selecionados = getTitulosSelecionadosSlots();
    const valorAtualSlot = document.getElementById('input-titulo-slot-' + index).value;

    const disponiveis = todosTitulos.filter(t =>
        t !== tituloAtivo && (!selecionados.includes(t) || t === valorAtualSlot)
    );

    const lista = document.getElementById('lista-titulos-slot-opcoes');
    lista.innerHTML = '';

    const optNenhum = document.createElement('label');
    optNenhum.className = 'titulo-opcao';
    optNenhum.innerHTML = `<input type="radio" name="titulo-slot-radio" value="" ${!valorAtualSlot ? 'checked' : ''}><span>Nenhum</span>`;
    lista.appendChild(optNenhum);

    disponiveis.forEach(t => {
        const opt = document.createElement('label');
        opt.className = 'titulo-opcao';
        opt.innerHTML = `<input type="radio" name="titulo-slot-radio" value="${t}" ${valorAtualSlot === t ? 'checked' : ''}><span>${t}</span>`;
        lista.appendChild(opt);
    });

    lista.querySelectorAll('input[name="titulo-slot-radio"]').forEach(radio => {
        radio.addEventListener('change', () => {
            selecionarTituloSlotDireto(alvoTituloSlot, radio.value);
            fecharModalTituloSlot();
        });
    });

    document.getElementById('modal-titulos-slot').style.display = 'flex';
}

function fecharModalTituloSlot() {
    document.getElementById('modal-titulos-slot').style.display = 'none';
}

function removerTituloSlot(event, index) {
    event.stopPropagation();
    selecionarTituloSlotDireto(index, '');
}

document.querySelectorAll('input[name="titulo-radio"]').forEach(radio => {
    radio.addEventListener('change', () => {
        const titulo = radio.value;
        document.getElementById('input-titulo-ativo').value = titulo;
        const cor = document.getElementById('input-cor-titulo').value;
        atualizarPreviewTitulo(titulo, cor);

        const container = document.getElementById('slots-titulos-secundarios');
        if (container) {
            container.dataset.tituloAtivo = titulo;
            document.querySelectorAll('input[name="titulosPublicos[]"]').forEach((inp, idx) => {
                if (titulo && inp.value === titulo) {
                    selecionarTituloSlotDireto(idx, '');
                }
            });
        }
    });
});

document.addEventListener('DOMContentLoaded', function() {
    const nomeInput = document.querySelector('.input-perfil-nome');
    
    if (nomeInput) {
        const autoExpandir = function() {
            nomeInput.style.height = 'auto';
            nomeInput.style.height = nomeInput.scrollHeight + 'px';
        };

        autoExpandir();

        nomeInput.addEventListener('input', autoExpandir);
    }
});