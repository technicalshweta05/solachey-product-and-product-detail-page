// ==========================
// AOS INIT
// ==========================

AOS.init({
    duration: 1000,
    once: true
});


// ==========================
// MOBILE MENU TOGGLE
// ==========================

const hamburger = document.querySelector(".hamburger");
const mobileMenu = document.querySelector(".mobile-menu");

hamburger.addEventListener("click", () => {

    mobileMenu.classList.toggle("active");

    const icon = hamburger.querySelector("i");

    if(mobileMenu.classList.contains("active")){
        icon.classList.remove("fa-bars");
        icon.classList.add("fa-xmark");
    }
    else{
        icon.classList.remove("fa-xmark");
        icon.classList.add("fa-bars");
    }

});


// ==========================
// SMOOTH SCROLL
// ==========================

document.querySelectorAll('a[href^="#"]').forEach(anchor => {

    anchor.addEventListener("click", function(e){

        e.preventDefault();

        const target = document.querySelector(this.getAttribute("href"));

        if(target){

            target.scrollIntoView({
                behavior: "smooth"
            });

        }

    });

});




// ==========================
// SEARCH FILTER
// ==========================

const searchInput = document.querySelector(".search-box input");

const productCards = document.querySelectorAll(".product-card");

searchInput.addEventListener("keyup", () => {

    const searchValue = searchInput.value.toLowerCase();

    productCards.forEach(card => {

        const title = card.querySelector("h3").innerText.toLowerCase();

        if(title.includes(searchValue)){

            card.style.display = "block";

        }
        else{

            card.style.display = "none";

        }

    });

});

