function toggleApoiadores() {
    const grid = document.getElementById('grid-apoiadores');
    const seta = document.getElementById('seta-apoiadores');
    
    if (grid.style.display === "none") {
        grid.style.display = "grid";
        seta.style.transform = "rotate(0deg)";
    } else {
        grid.style.display = "none";
        seta.style.transform = "rotate(-90deg)";
    }
}

function toggleAntigosApoiadores() {
    const grid = document.getElementById('grid-antigos-apoiadores');
    const seta = document.getElementById('seta-antigos-apoiadores');
    
    if (grid.style.display === "none") {
        grid.style.display = "grid";
        seta.style.transform = "rotate(0deg)";
    } else {
        grid.style.display = "none";
        seta.style.transform = "rotate(-90deg)";
    }
}