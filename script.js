const carousel = document.querySelector(".carousel");
let index = 0; 
const totalSlides = carousel.children.length;
function showSlide(){ 
    const horizontalOffset = index * 100; 
    carousel.style.transform = `translateX(-${horizontalOffset}%)`;
}
function nextSlide(){ 
    index = (index + 1) % totalSlides; 
    showSlide();
}
function startAuto(){ 
    interval = setInterval(nextSlide, 4000);
    startAuto();
}

function prevSlide(){ 
    index = (index - 1 + totalSlides) % totalSlides;
    showSlide();
}
const dots = document.querySelectorAll(".dot");
dots.forEach((dot)=>{
    index = Number(dot.dataset.slide);
    showSlide();
    updateDots();
})
function updateDots() { 
    dots.forEach(dot =>{ 
        dot.classList.remove("active");
    })
    dots[index].classList.add("active");
}