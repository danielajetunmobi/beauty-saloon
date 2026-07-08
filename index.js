//Scroll Reveal Animations

const scrollReveal = document.querySelectorAll('.scroll-reveal');

const revealOnSscroll =()=>{
    scrollReveal.forEach(element=>{
        const elementTOP = element.getBoundingClientRect().top;
        const windowHeight =window.innerHeight;

        if (elementTOP < windowHeight -100){
            element.classList.add('active')
        }
    })
}

window.addEventListener('scroll',revealOnSscroll);
window.addEventListener('load',revealOnSscroll)