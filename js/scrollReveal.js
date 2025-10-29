//Scroll Reveal

const hero = document.querySelector("#hero .max-w-7xl");
const heroH1 = hero.querySelector("h1");
const heroPs = hero.querySelectorAll("p");
const heroBtns = hero.querySelector(".flex")

ScrollReveal().reveal(hero, {delay: 200});
ScrollReveal().reveal(heroH1, {delay: 300, origin:'left'});
ScrollReveal().reveal(heroPs, {delay: 400, origin:'top'});
ScrollReveal().reveal(heroBtns, {delay: 500, origin:'top'});


const services = document.querySelector("#servicios .max-w-7xl");
const servicesGrid = document.querySelector("#servicios .max-w-7xl .grid")

ScrollReveal().reveal(services, {delay: 375});
ScrollReveal().reveal(servicesGrid, {delay: 500, origin:'bottom'});

const productos = document.querySelector("#productos .max-w-7xl");
const productosGrid = document.querySelector("#productos .max-w-7xl .grid")

ScrollReveal().reveal(productos, {delay: 375});
ScrollReveal().reveal(productosGrid, {delay: 500, origin: 'bottom'});

const technologies = document.querySelector("#tecnologias .max-w-7xl");
const technologiesGrid = document.querySelector("#tecnologias .max-w-7xl .grid");

ScrollReveal().reveal(technologies, {delay: 375});
ScrollReveal().reveal(technologiesGrid, {delay: 500, origin:'bottom'});

const contracts = document.querySelector("#contratos .max-w-7xl");
const contractsGrid = document.querySelector("#contratos .max-w-7xl .grid")

ScrollReveal().reveal(contracts, {delay: 375});
ScrollReveal().reveal(contracts, {delay: 500, origin:'bottom'});
