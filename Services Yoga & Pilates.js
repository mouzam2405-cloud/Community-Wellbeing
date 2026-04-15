/*
   BACK BUTTON
*/
const backBtn = document.getElementById("backBtn");

backBtn.addEventListener("click", () => {
  window.history.back();
});

/* 
    HOVER 
*/
backBtn.addEventListener("mouseenter", () => {
  backBtn.style.background = "#6B8F71";
  backBtn.style.transform = "scale(1.1)";
});

backBtn.addEventListener("mouseleave", () => {
  backBtn.style.background = "#9B89B4";
  backBtn.style.transform = "scale(1)";
});


/*
   SMOOTH SLIDER
*/
const slides = document.querySelector(".slides");
const images = document.querySelectorAll(".slides img");
const nextBtn = document.getElementById("nextBtn");
const prevBtn = document.getElementById("prevBtn");

let index = 0;
const total = images.length;

function updateSlide() {
  slides.style.transform = `translateX(-${index * 100}%)`;
}

/* 
   NEXT 
*/
nextBtn.addEventListener("click", () => {
  index = (index + 1) % total;
  updateSlide();
});

/* 
   PREV 
*/
prevBtn.addEventListener("click", () => {
  index = (index - 1 + total) % total;
  updateSlide();
});

/* 
   AUTO 
*/
setInterval(() => {
  index = (index + 1) % total;
  updateSlide();
}, 3000);


/* 
   BUTTON HOVER 
*/
[nextBtn, prevBtn].forEach(btn => {
  btn.addEventListener("mouseenter", () => {
    btn.style.background = "#6B8F71";
    btn.style.transform = "translateY(-50%) scale(1.2)";
  });

  btn.addEventListener("mouseleave", () => {
    btn.style.background = "rgba(0,0,0,0.5)";
    btn.style.transform = "translateY(-50%) scale(1)";
  });
});


/*
   READ MORE
*/
const readBtn = document.getElementById("readMoreBtn");
const moreText = document.getElementById("moreText");

let expanded = false;

/* 
   initial color 
*/
readBtn.style.color = "#007BFF";

readBtn.addEventListener("click", () => {
  expanded = !expanded;

  if (expanded) {
    moreText.style.display = "inline";
    readBtn.textContent = "Read Less";
    readBtn.style.color = "red";
  } else {
    moreText.style.display = "none";
    readBtn.textContent = "Read More";
    readBtn.style.color = "#007BFF";
  }
});

/* 
   underline hover 
*/
readBtn.addEventListener("mouseenter", () => {
  readBtn.style.textDecoration = "underline";
});

readBtn.addEventListener("mouseleave", () => {
  readBtn.style.textDecoration = "none";
});