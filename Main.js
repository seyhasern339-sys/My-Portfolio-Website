// console.log("Hello");

const navToggle=document.querySelector(".nav-toggle");
const navLinks=document.querySelector(".nav-link");

navToggle.addEventListener('click',()=>{
    navLinks.classList.toggle("is-open")
});


// hide

navLinks.querySelectorAll("a").forEach((link)=>{
    link.addEventListener('click', ()=>{
        navLinks.classList.remove("is-open")
    })
})

//   const navToggle = document.querySelector(".nav-toggle");
//   const navLinks = document.querySelector(".nav-link");

//   if (navToggle && navLinks) {
//     navToggle.addEventListener("click", () => {
//       navLinks.classList.toggle("open");
//     });

//     navLinks.querySelectorAll("a").forEach((link) => {
//       link.addEventListener("click", () => {
//         navLinks.classList.remove("open");
//       });
//     });
//   }



