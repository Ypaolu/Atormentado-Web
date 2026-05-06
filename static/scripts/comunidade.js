function toggleSecao(idGrid, idSeta) {
    const grid = document.getElementById(idGrid);
    const seta = document.getElementById(idSeta);
    
    const displayAtual = window.getComputedStyle(grid).display;

    if (displayAtual === "none") {
        grid.style.display = "flex";
        seta.style.transform = "rotate(0deg)";
    } else {
        grid.style.display = "none";
        seta.style.transform = "rotate(-90deg)";
    }
}