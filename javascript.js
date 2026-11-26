
/* ==================================
   1. MOBILE NAVIGATION
================================== */

// Get the menu button from HTML
const menuBtn = document.getElementById("menuBtn");

// Get the navigation links from HTML
const navLinks = document.getElementById("navLinks");

// When the menu button is clicked
menuBtn.addEventListener("click", function() {

    // Show or hide the navigation links
    navLinks.classList.toggle("open");

});


/* ==================================
   2. CLOSE MENU AFTER CLICKING LINK
================================== */

// Get all navigation links
const links = navLinks.querySelectorAll("a");

// Loop through every link
links.forEach(function(link) {

    // When a link is clicked
    link.addEventListener("click", function() {

        // Close the menu
        navLinks.classList.remove("open");

    });

});


/* ==================================
   3. AUTOMATIC COPYRIGHT YEAR
================================== */

// Get the year element from HTML
const year = document.getElementById("year");

// Display the current year
year.textContent = new Date().getFullYear();


/* ==================================
   4. ART STYLES CAROUSEL
================================== */

const stylesTrack = document.querySelector("#styles .styles-track");
const styleCards = stylesTrack ? Array.from(stylesTrack.querySelectorAll(".gallery-card")) : [];
const previousStyle = document.querySelector("#styles .styles-prev");
const nextStyle = document.querySelector("#styles .styles-next");
let styleIndex = 0;
let styleTimer;

function visibleStyleCount() {
    if (window.innerWidth <= 700) return 1;
    if (window.innerWidth <= 1000) return 2;
    return 3;
}

function updateStyleCarousel() {
    if (!stylesTrack) return;

    const maxIndex = Math.max(0, styleCards.length - visibleStyleCount());
    styleIndex = Math.min(styleIndex, maxIndex);

    const firstCard = styleCards[0];
    if (!firstCard) return;

    const gap = parseFloat(getComputedStyle(stylesTrack).gap) || 0;
    const offset = styleIndex * (firstCard.getBoundingClientRect().width + gap);
    stylesTrack.style.transform = `translateX(-${offset}px)`;
}

function moveStyles(direction) {
    if (!stylesTrack) return;

    const maxIndex = Math.max(0, styleCards.length - visibleStyleCount());
    styleIndex += direction;

    if (styleIndex < 0) styleIndex = maxIndex;
    if (styleIndex > maxIndex) styleIndex = 0;

    updateStyleCarousel();
}

if (stylesTrack) {
    previousStyle.addEventListener("click", function() {
        moveStyles(-1);
    });

    nextStyle.addEventListener("click", function() {
        moveStyles(1);
    });

    window.addEventListener("resize", updateStyleCarousel);

    styleTimer = window.setInterval(function() {
        moveStyles(1);
    }, 4000);
}
