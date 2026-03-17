let count = 0;

// Buttons
const catBtn = document.getElementById("catBtn");
const dogBtn = document.getElementById("dogBtn");
const cowBtn = document.getElementById("cowBtn");

// Sections
const catSection = document.getElementById("catSection");
const dogSection = document.getElementById("dogSection");
const cowSection = document.getElementById("cowSection");

// Counter
const counter = document.getElementById("counter");

// Reset
const resetBtn = document.getElementById("resetBtn");

// Helper to update counter
function updateCounter() {
    counter.textContent = "Animals on screen: " + count;
}

// Reveal functions
function reveal(section, button) {
    if (section.style.display === "flex") return;

    section.style.display = "flex";
    button.classList.add("active");
    count++;
    updateCounter();
}

function hide(section, button) {
    if (section.style.display === "none") return;

    section.style.display = "none";
    button.classList.remove("active");
    count--;
    updateCounter();
}

catBtn.addEventListener("click", () => reveal(catSection, catBtn));
dogBtn.addEventListener("click", () => reveal(dogSection, dogBtn));
cowBtn.addEventListener("click", () => reveal(cowSection, cowBtn));

document.querySelectorAll(".hideBtn")[0]
    .addEventListener("click", () => hide(catSection, catBtn));

document.querySelectorAll(".hideBtn")[1]
    .addEventListener("click", () => hide(dogSection, dogBtn));

document.querySelectorAll(".hideBtn")[2]
    .addEventListener("click", () => hide(cowSection, cowBtn));

// Reset function
resetBtn.addEventListener("click", () => {
    catSection.style.display = "none";
    dogSection.style.display = "none";
    cowSection.style.display = "none";

    catBtn.classList.remove("active");
    dogBtn.classList.remove("active");
    cowBtn.classList.remove("active");

    count = 0;
    updateCounter();
});