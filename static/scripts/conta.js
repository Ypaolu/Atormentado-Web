function abrirModal() {
    document.getElementById('modal-molduras').style.display = 'block';
}

function fecharModal() {
    document.getElementById('modal-molduras').style.display = 'none';
}

function selecionarMoldura(caminho) {
    document.getElementById('moldura-preview').src = "/" + caminho;
    document.getElementById('input-moldura').value = caminho;
    fecharModal();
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
    let modal = document.getElementById('modal-molduras');
    if (event.target == modal) {
        fecharModal();
    }
}