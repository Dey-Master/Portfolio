const openModal = document.querySelector('#open-modal');
const closeModal = document.querySelector('#close-modal');
const modal = document.querySelector('#modal');
const fade = document.querySelector('#fade');

const toogleModal = () => {
    modal.classList.toggle('hide');
    fade.classList.toggle('hide');
}

[openModal, closeModal, fade].forEach((el) => {
    el.addEventListener('click', () => toogleModal());
});

// Menu Hambúrguer Mobile
const menuToggle = document.querySelector('#menuToggle');
const navMenu = document.querySelector('#navMenu');

menuToggle.addEventListener('click', () => {
    menuToggle.classList.toggle('active');
    navMenu.classList.toggle('active');
});

// Fechar menu quando clicar em um link
navMenu.querySelectorAll('a').forEach(link => {
    link.addEventListener('click', () => {
        menuToggle.classList.remove('active');
        navMenu.classList.remove('active');
    });
});