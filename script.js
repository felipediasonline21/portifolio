/* --- DADOS DOS PROJETOS (EDITAR AQUI) --- */
const projectsData = [
    {
        // Projeto 0: Robô OBR
        title: "Mentoria Equipe OBR 2025",
        description: "Projeto desenvolvido para a Olimpíada Brasileira de Robótica (Nível 2). O desafio consistia em criar um robô autônomo capaz de navegar por um terreno irregular, subir rampas e identificar vítimas térmicas e visuais. Atuei desde a modelagem 3D, passando para montagem e circuito elétrico até o desenvolvimento da programação com os alunos.",
        tags: ["C++", "Arduino Mega", "Mecânica e Elétrica", "Modelagem 3D"],
        coverImage: "Photos/inovamind.jpg",
        images: [
            "Photos/robo.jpg",
            "Photos/robo2.jpg",
            "Photos/m1nz3I8cj2Qosp.jpg",
            "Photos/N8RO9LPxg5G4AH.png"
        ]
    },
    {
        // Projeto 1: CNC/Laser
        title: "Jogo Tabuleiro (Fresadora CNC Davi)",
        description: "Desenvolvimento de um jogo educativo com aluno do Ensino Médio. O projeto integrou design no Figma, usinagem em CNC Davi e modelagem 3D no Tinkercad, unindo ferramentas para potencializar o aprendizado da matemática através do mão na massa.",
        tags: ["Inkscape","CNC Router", "Modelagem 2D", "Modelagem e Impressão 3D"],
        coverImage: "Photos/ZQ9FMeFU_OwCZk.png",
        images: [
            "Photos/ZQ9FMeFU_OwCZk.png",
            "Photos/17lbqw2qll4wpq.jpg",
            "Photos/qRCXeK9s_n81xT.png",
            "Photos/FrXyDNFBkRZ4C7.jpg"
        ]
    },
    {
        // Projeto 2: FLL
        title: "Mentor equipe FLL Challenge 2025",
        description: "Atuação como mento da equipe New Gears do Sesi 242 - Vinhedo SP, com foco no desenvolvimento dos Core Values, Design do Robô (LEGO Spike Prime) e Pesquisa do Projeto de Inovação.",
        tags: ["Pesquisa aprofundada", "LEGO Spike", "Inovação", "Mentoria"],
        coverImage: "Photos/capa_NG.jpg",
        images: [
            "Photos/capa_NG.jpg",
            "Photos/IMG_0600.jpg",
            "Photos/IMG_0610.jpg",
            "Photos/IMG_0583.jpg",
            "Photos/IMG_0601.jpg"
        ]
    },
    {
        // Projeto 3
        title: "Projeto Cinema (Eixo) - Oscar",
        description: "Com o objetivo de celebrar as produções audiovisuais dos alunos do 6º ano no projeto de eixo sobre cinema, desenvolvi uma versão personalizada do troféu Oscar para premiação.",
        tags: ["Modelagem e Impressão 3D"],
        coverImage: "Photos/57kbwlXwiekXVc.jpg",
        images: [
            "Photos/57kbwlXwiekXVc.jpg",
            "Photos/Rgh-59ii0LAWVT.jpg",
            "Photos/jpIQfhorb8QbGo.jpg"
        ]
    },
    {
        // Projeto 4
        title: "Quebra Cabeça dos Estados Brasileiros",
        description: "Desenvolvimento de um quebra-cabeça completo do mapa do Brasil, dividido por estados e regiões. Muito mais que um objeto, este quebra-cabeça é um facilitador de aula, que permite que o aprendizado saia do livro e vá para as mãos dos alunos.",
        tags: ["Modelagem 2D", "Inkscape & Figma", "Corte a Laser"],
        coverImage: "Photos/MI_zVQeVI0Bke4.jpg",
        images: [
            "Photos/r8SsyH0rCTyS8x.png",
            "Photos/MI_zVQeVI0Bke4.jpg",
            "Photos/0jacubnv-7mf4a.jpg",
            "Photos/B6SOOvnXojM4Sn.jpg",
            "Photos/msbwlcYsvKeQSq.jpg",
            "Photos/Quf8RoTjxwO6zK.jpg",
            "Photos/TuNjIzSdQjDnII.jpg"
        ]
    },
    {
        // Projeto 5
        title: "Peças Temáticas Regiões do Brasil",
        description: "Para celebrar a diversidade do país durante a Festa Junina, desenvolvi um conjunto de mapas regionais tematizados. Cada peça serviu como suporte didático e cenográfico, traduzindo ícones e cultura local.",
        tags: ["Modelagem 2D", "Figma & Inkscape", "Pintura", "Corte a Laser"],
        coverImage: "Photos/IMG_7566.jpg",
        images: [
            "Photos/IMG_7566.jpg",
            "Photos/8Bjx4shPMORzVs.jpg",
            "Photos/OT1ibTUwGQJduq.jpg",
            "Photos/qAKrPXOj1bRThg.jpg",
            "Photos/ndFIX0U4nk4vp-.png"
        ]
    },
    {
        // Projeto 6
        title: "Relógios 3D",
        description: "Projeto desenvolvido no Tinkercad e impresso em 3D para as aulas do 3º ano. O objetivo foi criar uma ferramenta pedagógica que facilitasse o ensino das horas.",
        tags: ["Modelagem e Impressão 3D", "Tinkercad & Bambu Studio"],
        coverImage: "Photos/IMG_0340.jpg",
        images: [
            "Photos/IMG_0340.jpg",
            "Photos/nLs7prF5jb8O0R.jpg",
            "Photos/Rd_x3p39lK-Som.jpg",
            "Photos/6iabezmJc7WRc3.png"

        ]
    },
        {
        // Projeto 7
        title: "Troféu Batalha de Robôs",
        description: "Projeto desenvolvido no Tinkercad e impresso em 3D para as aulas do 3º ano. O objetivo foi criar uma ferramenta pedagógica que facilitasse o ensino das horas.",
        tags: ["Modelagem 2D e Inkscape", "Corte à Laser"],
        coverImage: "Photos/IMG_0580.jpg",
        images: [
           "Photos/IMG_0580.jpg",
           "Photos/m6XbglOI2bL-8O.png",
           "Photos/NJouiFWCmo29Hd.jpg"
        ]
    },
            {
        // Projeto 8
        title: "Saber em Ação 2026",
        description: "Projeto desenvolvido para o Saber em Ação Sesi 2026.",
        tags: ["Modelagem 2D e Inkscape", "Corte à Laser", "Maker Case"],
        coverImage: "Photos/IMG_0969.jpg",
        images: [
            "Photos/IMG_0969.jpg",
            "Photos/IMG_0971.jpg",
            "Photos/IMG_0972.jpg",
            "Photos/IMG_0973.jpg",
            "Photos/IMG_0945.jpg",
            "Photos/IMG_0946.jpg",
            "Photos/IMG_0948.jpg",
            "Photos/IMG_0964.jpg",
            "Photos/IMG_0966.jpg"
        ]
    }
];

/* --- LÓGICA DO MENU MOBILE --- */
const hamburger = document.querySelector(".hamburger");
const navLinks = document.querySelector(".nav-links");
const navLinksItems = document.querySelectorAll(".nav-links li a");

hamburger.addEventListener("click", () => {
    hamburger.classList.toggle("active");
    navLinks.classList.toggle("active");
});

navLinksItems.forEach(item => {
    item.addEventListener("click", () => {
        hamburger.classList.remove("active");
        navLinks.classList.remove("active");
    });
});

/* --- EFEITO DE DIGITAÇÃO --- */
const typingTextElement = document.querySelector(".typing-text");
const textsToType = ["Desenvolvedor Maker", "Educador em Robótica", "Mentor FLL & OBR"];
let textIndex = 0;
let charIndex = 0;
let isDeleting = false;

function typeEffect() {
    const currentText = textsToType[textIndex];
    if (isDeleting) {
        typingTextElement.textContent = currentText.substring(0, charIndex - 1);
        charIndex--;
    } else {
        typingTextElement.textContent = currentText.substring(0, charIndex + 1);
        charIndex++;
    }
    
    let typeSpeed = isDeleting ? 50 : 100;
    if (!isDeleting && charIndex === currentText.length) {
        typeSpeed = 2000; isDeleting = true;
    } else if (isDeleting && charIndex === 0) {
        isDeleting = false; textIndex = (textIndex + 1) % textsToType.length; typeSpeed = 500;
    }
    setTimeout(typeEffect, typeSpeed);
}
document.addEventListener('DOMContentLoaded', typeEffect);

/* --- ANIMAÇÃO DE SCROLL --- */
const scrollElements = document.querySelectorAll(".animate");
const scrollObserver = new IntersectionObserver((entries, observer) => {
    entries.forEach(entry => {
        if(entry.isIntersecting) {
            entry.target.classList.add("visible");
            observer.unobserve(entry.target);
        }
    });
}, { threshold: 0.1 });

scrollElements.forEach((el) => scrollObserver.observe(el));

/* --- MODAL --- */
const modal = document.getElementById("project-modal");
const modalImg = document.getElementById("modal-hero-img");
const modalTitle = document.getElementById("modal-title");
const modalDesc = document.getElementById("modal-description");
const modalTags = document.getElementById("modal-tags");
const modalGallery = document.getElementById("modal-gallery");

function openModal(index) {
    const project = projectsData[index];
    
    modalImg.style.backgroundImage = `url('${project.coverImage}')`;
    modalTitle.textContent = project.title;
    modalDesc.textContent = project.description;
    
    modalTags.innerHTML = "";
    project.tags.forEach(tag => {
        const span = document.createElement("span");
        span.textContent = tag;
        modalTags.appendChild(span);
    });
    
    modalGallery.innerHTML = "";
    project.images.forEach(imgSrc => {
        const img = document.createElement("img");
        img.src = imgSrc;
        modalGallery.appendChild(img);
    });
    
    modal.classList.add("active");
    document.body.style.overflow = "hidden"; 
}

function closeModal() {
    modal.classList.remove("active");
    document.body.style.overflow = "auto"; 
}

window.onclick = function(event) {
    if (event.target == modal) closeModal();
}