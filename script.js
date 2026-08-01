// =============================
// TYPING EFFECT
// =============================

const typingText = document.querySelector(".hero-text h2");

const words = [
    "Frontend Developer",
    "UI Developer",
    "Website Designer",
    "JavaScript Developer"
];


let wordIndex = 0;
let charIndex = 0;
let isDeleting = false;


function typeEffect(){


    const currentWord = words[wordIndex];


    if(isDeleting){

        typingText.textContent =
        currentWord.substring(0,charIndex--);

    }
    else{

        typingText.textContent =
        currentWord.substring(0,charIndex++);

    }



    if(!isDeleting && charIndex === currentWord.length){

        isDeleting = true;

        setTimeout(typeEffect,1500);

        return;

    }



    if(isDeleting && charIndex === 0){

        isDeleting = false;

        wordIndex++;

        if(wordIndex === words.length){

            wordIndex = 0;

        }

    }



    setTimeout(typeEffect,100);

}


typeEffect();





// =============================
// SCROLL REVEAL ANIMATION
// =============================


const sections = document.querySelectorAll("section");


const revealOnScroll = () => {


    sections.forEach(section => {


        const sectionTop =
        section.getBoundingClientRect().top;


        const screenHeight =
        window.innerHeight;



        if(sectionTop < screenHeight - 100){

            section.classList.add("show");

        }


    });


};



window.addEventListener(
"scroll",
revealOnScroll
);


revealOnScroll();






// =============================
// NAVBAR BACKGROUND EFFECT
// =============================


const header = document.querySelector("header");


window.addEventListener(
"scroll",
()=>{


    if(window.scrollY > 50){

        header.style.background =
        "rgba(2,6,23,0.95)";

    }
    else{

        header.style.background =
        "rgba(2,6,23,0.8)";

    }


});








// =============================
// ACTIVE NAV LINK
// =============================


const navLinks =
document.querySelectorAll(
"nav ul li a"
);



window.addEventListener(
"scroll",
()=>{


let current="";


sections.forEach(section=>{


const sectionTop =
section.offsetTop - 150;


const sectionHeight =
section.clientHeight;



if(
window.scrollY >= sectionTop
&&
window.scrollY < sectionTop + sectionHeight
){

current = section.getAttribute("id");

}


});



navLinks.forEach(link=>{


link.style.color="white";


if(
link.getAttribute("href")
===
"#"+current
){

link.style.color="#38bdf8";

}


});


});







// =============================
// AUTO UPDATE YEAR
// =============================


const year =
document.querySelector("footer p");


const currentYear =
new Date().getFullYear();



if(year){

year.innerHTML =
`© ${currentYear} mohammed | Frontend Developer`;

}







// =============================
// PAGE LOAD MESSAGE
// =============================


window.addEventListener(
"load",
()=>{


console.log(
"Portfolio Website Loaded Successfully 🚀"
);


});