// Typing Animation

const words = [
    "Aspiring Software Developer",
    "Web Developer",
    "Problem Solver",
    "Tech Enthusiast"
];

let wordIndex = 0;
let charIndex = 0;

const typing = document.getElementById("typing");

function typeEffect(){

    if(charIndex < words[wordIndex].length){

        typing.textContent += words[wordIndex].charAt(charIndex);

        charIndex++;

        setTimeout(typeEffect,100);

    }
    else{

        setTimeout(eraseEffect,1500);
    }
}

function eraseEffect(){

    if(charIndex > 0){

        typing.textContent = words[wordIndex].substring(0,charIndex-1);

        charIndex--;

        setTimeout(eraseEffect,50);
    }
    else{

        wordIndex++;

        if(wordIndex >= words.length){
            wordIndex = 0;
        }

        setTimeout(typeEffect,300);
    }
}

typeEffect();


// Scroll Animation

const fadeElements = document.querySelectorAll(".fade");

window.addEventListener("scroll",()=>{

         fadeElements.forEach(element=>{

            const top = element.getBoundingClientRect().top;

            if(top < window.innerHeight - 100){

            element.classList.add("show");

            }

        });

});