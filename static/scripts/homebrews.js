function alertaLimiteHomebrew() {
    Swal.fire({
        title: '<span style="font-family: \'Cinzel\', serif; color: #fff;">LIMITE ATINGIDO!</span>',
        html: `
            <div style="color: #eee; text-align: center; padding: 10px;">
                <p>Você atingiu o limite de <b>30 homebrews</b>.</p>
                <p style="margin-top: 15px; font-size: 0.9rem; color: #aaa;">
                    Para poder criar mais, você pode <b>apagar</b> uma homebrew antiga ou 
                    se tornar um <b>Lorde da Tempestade</b> para ter espaço ilimitado!
                </p>
            </div>
        `,
        background: '#111',
        icon: 'warning',
        iconColor: '#890000',
        showCancelButton: true,
        confirmButtonText: '<i class="fa-solid fa-heart"></i> Apoiar no Catarse',
        cancelButtonText: 'Entendido',
        confirmButtonColor: '#890000',
        cancelButtonColor: '#333',
        customClass: {
            popup: 'hb-card-popup'
        }
    }).then((result) => {
        if (result.isConfirmed) {
            window.open('https://www.catarse.me/atormentado', '_blank');
        }
    });
}

function toggleCard(element) {
    const content = element.nextElementSibling;
    const icon = element.querySelector('.toggle-icon');
    
    if (content.style.display === "block") {
        content.style.display = "none";
        icon.style.transform = "rotate(0deg)";
    } else {
        content.style.display = "block";
        icon.style.transform = "rotate(180deg)";
    }
}

function filtrarHomebrews() {
    let input = document.getElementById('buscaHomebrew').value.toLowerCase();
    let cards = document.getElementsByClassName('hb-card');
    let container = document.getElementById('listaHomebrews');
    let encontrou = 0;

    const msgAntiga = document.getElementById('msg-vazia');
    if (msgAntiga) msgAntiga.remove();

    for (let card of cards) {
        let nome = card.querySelector('.hb-name').innerText.toLowerCase();
        let tipo = card.querySelector('.hb-subtitle').innerText.toLowerCase();
        
        if (nome.includes(input) || tipo.includes(input)) {
            card.style.display = "block";
            encontrou++;
        } else {
            card.style.display = "none";
        }
    }

    if (encontrou === 0) {
        let msg = document.createElement('p');
        msg.id = 'msg-vazia';
        msg.style.textAlign = 'center';
        msg.style.marginTop = '50px';
        msg.style.color = '#888';
        msg.innerText = 'Nenhuma homebrew encontrada.';
        container.appendChild(msg);
    }
}

function toggleFiltro() {
    document.getElementById("dropdownFiltro").classList.toggle("show");
}

window.onclick = function(event) {
    if (!event.target.matches('.btn-filter-hb') && !event.target.matches('.fa-filter')) {
        var dropdowns = document.getElementsByClassName("hb-dropdown-content");
        for (var i = 0; i < dropdowns.length; i++) {
            var openDropdown = dropdowns[i];
            if (openDropdown.classList.contains('show')) {
                openDropdown.classList.remove('show');
            }
        }
    }
}

function aplicarFiltro(tipo) {
    let cards = document.getElementsByClassName('hb-card');
    let container = document.getElementById('listaHomebrews');
    tipo = tipo.toLowerCase();
    let encontrou = 0;

    const msgAntiga = document.getElementById('msg-vazia');
    if (msgAntiga) msgAntiga.remove();

    for (let card of cards) {
        let subtitulo = card.querySelector('.hb-subtitle').innerText.toLowerCase().trim();
        
        if (tipo === 'todos' || subtitulo === tipo || subtitulo.includes(tipo)) {
            card.style.display = "block";
            encontrou++;
        } else {
            card.style.display = "none";
        }
    }

    if (encontrou === 0) {
        let msg = document.createElement('p');
        msg.id = 'msg-vazia';
        msg.style.textAlign = 'center';
        msg.style.marginTop = '50px';
        msg.style.color = '#888';
        msg.innerText = 'Nenhuma homebrew encontrada.';
        container.appendChild(msg);
    }

    toggleFiltro();
}

function deletarHomebrew(categoria, id, contexto, campanhaId) {
    let url = `/deletar-homebrew/${categoria}/${id}`;
    
    if (contexto === 'campanha') {
        url += `?campanha=${campanhaId}`;
    }
    
    Swal.fire({
        title: 'Tem certeza?',
        text: "Você não poderá reverter isso!",
        icon: 'warning',
        showCancelButton: true,
        confirmButtonColor: '#890000',
        cancelButtonColor: '#333',
        customClass: { popup: 'popup-borda-vermelha' },
        confirmButtonText: 'Sim, deletar!',
        cancelButtonText: 'Cancelar',
        background: '#1e1e1e',
        color: '#fff'
    }).then((result) => {
        if (result.isConfirmed) {
            fetch(url, { method: 'POST' })
            .then(response => {
                if (response.ok) {
                    Swal.fire({
                        title: 'Deletado!',
                        text: 'Sua homebrew foi removida.',
                        icon: 'success',
                        background: '#1e1e1e',
                        confirmButtonColor: '#890000',
                        customClass: { popup: 'popup-borda-vermelha' },
                        color: '#fff'
                    }).then(() => {
                        location.reload();
                    });
                } else {
                    Swal.fire('Erro!', 'Não foi possível deletar.', 'error');
                }
            })
            .catch(err => console.error("Erro no fetch:", err));
        }
    });
}