// =========================
// SLIDER VARIABLES
// =========================
const slider = document.getElementById("packageSlider");
const slides = document.querySelectorAll(".package-slide");
const dots = document.querySelectorAll(".dot");

let currentIndex = 0;
let startX = 0;
let isDragging = false;

// Update slider position & dots
function updateSlider() {
    slider.style.transform = `translateX(-${currentIndex * 100}%)`;

    dots.forEach((dot, i) => {
        dot.classList.toggle("active", i === currentIndex);
    });
}

// Touch Start
slider.addEventListener("touchstart", (e) => {
    startX = e.touches[0].clientX;
    isDragging = true;
});

// Touch Move
slider.addEventListener("touchmove", (e) => {
    if (!isDragging) return;

    let moveX = e.touches[0].clientX;
    let diff = startX - moveX;

    if (diff > 50) {
        nextSlide();
        isDragging = false;
    }
    if (diff < -50) {
        prevSlide();
        isDragging = false;
    }
});

// Touch End
slider.addEventListener("touchend", () => {
    isDragging = false;
});

// Next Slide
function nextSlide() {
    if (currentIndex < slides.length - 1) {
        currentIndex++;
        updateSlider();
    }
}

// Previous Slide
function prevSlide() {
    if (currentIndex > 0) {
        currentIndex--;
        updateSlider();
    }
}

// Dot Click
dots.forEach((dot, index) => {
    dot.addEventListener("click", () => {
        currentIndex = index;
        updateSlider();
    });
});

// Initialize slider
updateSlider();



// ===========================================
// ✅ STEP 2 — HAMBURGER MENU FUNCTION (WORKING)
// ===========================================
function toggleMenu() {
    document.querySelector(".nav-links").classList.toggle("show");
}
