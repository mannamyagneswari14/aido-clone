console.log("AÏDO Clone Loaded");
const faq=document.querySelectorAll(".faq-question");

faq.forEach(button=>{

button.onclick=()=>{

const answer=button.nextElementSibling;

answer.style.display=
answer.style.display==="block"?"none":"block";

}

});