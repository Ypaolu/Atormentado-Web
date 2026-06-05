async function resgatarInsignia() {
    try {
        const response = await fetch('/api/resgatar-insignia', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' }
        });

        if (response.status === 401 || response.redirected) {
            Swal.fire({
                title: 'Opa!',
                text: 'Você precisa fazer login para resgatar a moldura!',
                icon: 'warning',
                background: '#1a1a1a',
                color: '#fff',
                customClass: {
                    popup: 'popup-borda-vermelha'
                }
            });
            return;
        }

        const data = await response.json();

        if (data.status === 'info') {
            Swal.fire({ title: 'Aí sim!', text: data.mensagem, icon: 'info', background: '#1a1a1a', color: '#fff', customClass: {popup: 'popup-borda-vermelha'}});
        } else if (data.status === 'sucesso') {
            Swal.fire({ title: 'Sucesso!', text: data.mensagem, icon: 'success', background: '#1a1a1a', color: '#fff', customClass: {popup: 'popup-borda-vermelha'}});
        } else {
            Swal.fire({ title: 'Erro!', text: data.mensagem, icon: 'error', background: '#1a1a1a', color: '#fff', customClass: {popup: 'popup-borda-vermelha'}});
        }
    } catch (error) {
        console.error(error);
        Swal.fire({ title: 'Erro!', text: 'Falha ao conectar com o servidor.', icon: 'error', background: '#1a1a1a', color: '#fff', customClass: {popup: 'popup-borda-vermelha'}});
    }
}

let currentIndex = 0;
let slideInterval;
const track = document.getElementById('carousel-track');
const dots = document.querySelectorAll('.dot');
const slides = document.querySelectorAll('.carousel-slide');

function showSlide(index) {
    if (index >= slides.length) currentIndex = 0;
    else if (index < 0) currentIndex = slides.length - 1;
    else currentIndex = index;

    track.style.transform = `translateX(-${currentIndex * 100}%)`;

    dots.forEach(dot => dot.classList.remove('active'));
    dots[currentIndex].classList.add('active');
}

function moveSlide(step) {
    showSlide(currentIndex + step);
    resetTimer();
}

function currentSlide(index) {
    showSlide(index);
    resetTimer();
}

function startAutoplay() {
    slideInterval = setInterval(() => {
        showSlide(currentIndex + 1);
    }, 5000);
}

function resetTimer() {
    clearInterval(slideInterval);
    startAutoplay();
}

document.addEventListener("DOMContentLoaded", () => {
    const dots = document.querySelectorAll('.dot');
    const slides = document.querySelectorAll('.carousel-slide');
    
    if (slides.length > 0) {
        if (dots.length > 0) dots[0].classList.add('active');
        startAutoplay();
    }
});