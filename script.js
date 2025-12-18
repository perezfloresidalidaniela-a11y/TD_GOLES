// Abrir y Cerrar Modal
const modal = document.getElementById("modal-detalles");
const closeBtn = document.querySelector(".close-btn");

function abrirModal() { modal.style.display = "block"; }
closeBtn.onclick = () => { modal.style.display = "none"; }
window.onclick = (e) => { if (e.target == modal) modal.style.display = "none"; }

// Sistema de Pestañas
function openTab(evt, tabName) {
    let content = document.getElementsByClassName("tab-content");
    for (let i = 0; i < content.length; i++) { content[i].classList.remove("active"); }
    
    let links = document.getElementsByClassName("tab-link");
    for (let i = 0; i < links.length; i++) { links[i].classList.remove("active"); }
    
    document.getElementById(tabName).classList.add("active");
    evt.currentTarget.classList.add("active");
}

// Buscador
const buscador = document.getElementById('buscador');
if(buscador) {
    buscador.addEventListener('input', (e) => {
        const val = e.target.value.toLowerCase();
        document.querySelectorAll('.card-partido').forEach(card => {
            card.style.display = card.textContent.toLowerCase().includes(val) ? 'block' : 'none';
        });
    });
}