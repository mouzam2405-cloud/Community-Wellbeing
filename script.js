/* =========================
   SMOOTH SCROLL
========================= */
function scrollToSection(id){
  const section = document.getElementById(id);
  if(section){
    section.scrollIntoView({
      behavior:"smooth"
    });
  }
}

/* =========================
   NavBar HAMBURGER MENU
========================= */

const menuToggle = document.getElementById("menuToggle");
const nav = document.getElementById("nav");

if(menuToggle && nav){

  menuToggle.addEventListener("click", () => {

    nav.classList.toggle("active");

    if(nav.classList.contains("active")){
      menuToggle.textContent = "✖";
    }else{
      menuToggle.textContent = "☰";
    }

  });

}

/*NAV Line BAR*/

const navItems = document.querySelectorAll(".nav-item");
const sections = document.querySelectorAll("section");

/* Hover line */
navItems.forEach(item => {

  item.addEventListener("mouseenter", () => {
    item.classList.add("active");
  });

  item.addEventListener("mouseleave", () => {
    if(!item.dataset.current){
      item.classList.remove("active");
    }
  });

  item.addEventListener("click", () => {
    const target = item.dataset.target;

    if(target){
      const section = document.getElementById(target);

      if(section){
        section.scrollIntoView({
          behavior:"smooth"
        });
      }
    }
  });
});

/* Active page line on scroll */
function updateNavLine(){

  let current = "";

  sections.forEach(section => {

    const top = section.offsetTop - 120;
    const height = section.offsetHeight;

    if(window.scrollY >= top &&
       window.scrollY < top + height){
      current = section.id;
    }
  });

  navItems.forEach(item => {

    item.classList.remove("active");
    item.dataset.current = "";

    if(item.dataset.target === current){
      item.classList.add("active");
      item.dataset.current = "true";
    }
  });
}

window.addEventListener("scroll", updateNavLine);
updateNavLine();

/* =========================
   NAV HOVER
========================= */
document.querySelectorAll(".nav-item").forEach(item => {

  item.addEventListener("mouseenter", () => {
    item.style.transform = "scale(1.05)";
  });

  item.addEventListener("mouseleave", () => {
    item.style.transform = "scale(1)";
  });

});

/* =========================
   CARD HOVER
========================= */
document.querySelectorAll(".card").forEach(card => {

  card.addEventListener("mouseenter", () => {
    card.style.transform = "translateY(-8px)";
    card.style.boxShadow = "0 10px 20px rgba(0,0,0,0.15)";
  });

  card.addEventListener("mouseleave", () => {
    card.style.transform = "translateY(0)";
    card.style.boxShadow = "none";
  });

});

/* =========================
   BUTTON HOVER
========================= */
document.querySelectorAll("button").forEach(btn => {

  btn.addEventListener("mouseenter", () => {
    btn.style.opacity = "0.8";
  });

  btn.addEventListener("mouseleave", () => {
    btn.style.opacity = "1";
  });

});

/* =========================
   BREATHING SYSTEM
========================= */
const circle = document.getElementById("circle");
const breathText = document.getElementById("breathText");
const countdown = document.getElementById("countdown");
const startBtn = document.getElementById("startBtn");
const stopBtn = document.getElementById("stopBtn");

let breathingActive = false;
let countdownInterval = null;

if(startBtn && stopBtn && circle){

  startBtn.addEventListener("click", () => {
    if(breathingActive) return;
    breathingActive = true;
    startCycle();
  });

  stopBtn.addEventListener("click", () => {
    breathingActive = false;
    clearInterval(countdownInterval);

    circle.classList.add("no-transition");
    circle.style.transform = "scale(1)";

    setTimeout(() => {
      circle.classList.remove("no-transition");
    },50);

    if(breathText) breathText.textContent = "Ready?";
    if(countdown) countdown.textContent = "0";
  });
}

function startCycle(){
  if(!breathingActive) return;

  runPhase("Inhale...",4,"scale(1.5)", () => {
    runPhase("Hold...",7,"scale(1.5)", () => {
      runPhase("Exhale...",8,"scale(1)", () => {
        startCycle();
      });
    });
  });
}

function runPhase(label,seconds,scale,callback){

  if(!breathingActive) return;

  if(breathText) breathText.textContent = label;
  circle.style.transform = scale;

  let timeLeft = seconds;
  if(countdown) countdown.textContent = timeLeft;

  countdownInterval = setInterval(() => {

    if(!breathingActive){
      clearInterval(countdownInterval);
      return;
    }

    timeLeft--;
    if(countdown) countdown.textContent = timeLeft;

    if(timeLeft <= 0){
      clearInterval(countdownInterval);
      callback();
    }

  },1000);
}

/* =========================
   CONTACT FORM
========================= */
const contactForm = document.getElementById("contactForm");

if(contactForm){
  contactForm.addEventListener("submit", function(e){
    e.preventDefault();

    const successMsg =
      document.getElementById("successMsg");

    if(successMsg){
      successMsg.textContent =
        "Message sent successfully!";
    }

    this.reset();
  });
}

/* =========================
   OPEN PAGES
========================= */
function openEvent(page){
  window.location.href = page;
}

function openServices(page){
  window.location.href = page;
}

/* =========================
   DONATE
========================= */
const donateBtn = document.getElementById("donateBtn");

if(donateBtn){

  donateBtn.addEventListener("click", () => {
    window.location.href =
    "https://monzo.me/muhammadali6809?h=QvKYGd&account_type=personal";
  });

  donateBtn.addEventListener("mouseenter", () => {
    donateBtn.style.background = "#6B8F71";
    donateBtn.style.transform = "scale(1.05)";
  });

  donateBtn.addEventListener("mouseleave", () => {
    donateBtn.style.background = "#9B89B4";
    donateBtn.style.transform = "scale(1)";
  });
}

/* =========================
   TYPING EFFECT
========================= */
const typingText = document.getElementById("typingText");

if(typingText){

  const message = "Welcome to Community Wellbeing";
  let i = 0;

  function typeWriter(){
    if(i < message.length){
      typingText.textContent += message.charAt(i);
      i++;
      setTimeout(typeWriter,100);
    }
  }

  typeWriter();
}

/* =========================
   DOWN ARROW
========================= */
const downArrow = document.getElementById("downArrow");

if(downArrow){

  downArrow.addEventListener("click", () => {
    window.scrollTo({
      top:window.innerHeight,
      behavior:"smooth"
    });
  });

  downArrow.addEventListener("mouseenter", () => {
    downArrow.style.color = "#9B89B4";
    downArrow.style.transform = "scale(1.15)";
  });

  downArrow.addEventListener("mouseleave", () => {
    downArrow.style.color = "#6B8F71";
    downArrow.style.transform = "scale(1)";
  });
}

/* =========================
   HERO ZOOM
========================= */
/* REPLACE HERO ZOOM JS WITH THIS */

window.addEventListener("scroll", () => {

  const hero = document.getElementById("hero");

  if(hero){

    let scale = 1 + (window.scrollY * 0.0015);

    if(scale > 1.3){
      scale = 1.3;
    }

    hero.style.setProperty("--zoom", scale);
    hero.style.setProperty("position", "relative");

    hero.querySelector("::before");
  }

});

/* =========================
   REVEAL
========================= */
const reveals =
document.querySelectorAll(".reveal");

function revealOnScroll(){

  const trigger =
  window.innerHeight * 0.85;

  reveals.forEach(item => {

    const top =
    item.getBoundingClientRect().top;

    if(top < trigger){
      item.classList.add("show");
    }

  });
}

window.addEventListener("scroll",revealOnScroll);
revealOnScroll();


/* =========================
   TESTIMONIALS
========================= */
const testTrack =
document.querySelector(".testimonial-track");

const testimonials =
document.querySelectorAll(".testimonial");

const testNext =
document.getElementById("testNext");

const testPrev =
document.getElementById("testPrev");

if(testTrack && testimonials.length > 0){

  let testIndex = 0;
  const totalTests =
  testimonials.length;

  function updateTestimonials(){
    testTrack.style.transform =
      `translateX(-${testIndex * 100}%)`;
  }

  if(testNext){
    testNext.addEventListener("click", () => {
      testIndex =
      (testIndex + 1) % totalTests;
      updateTestimonials();
    });
  }

  if(testPrev){
    testPrev.addEventListener("click", () => {
      testIndex =
      (testIndex - 1 + totalTests) %
      totalTests;
      updateTestimonials();
    });
  }

  setInterval(() => {
    testIndex =
    (testIndex + 1) % totalTests;
    updateTestimonials();
  },4000);
}

/* =========================
   STATS COUNTER
========================= */
const counters =
document.querySelectorAll(".counter");

let counted = false;

function runCounters(){

  const statsSection =
  document.getElementById("stats");

  if(!statsSection || counted) return;

  const top =
  statsSection.getBoundingClientRect().top;

  const trigger =
  window.innerHeight * 0.85;

  if(top < trigger){

    counted = true;

    counters.forEach(counter => {

      const target =
      +counter.dataset.target;

      let count = 0;
      const increment =
      target / 100;

      function updateCount(){

        count += increment;

        if(count < target){
          counter.textContent =
          Math.floor(count);
          requestAnimationFrame(
            updateCount
          );
        }else{
          counter.textContent =
          target;
        }
      }

      updateCount();
    });
  }
}

window.addEventListener("scroll",
runCounters);

runCounters();

/* =========================
   PROGRESS BAR
========================= */

const progressBar = document.getElementById("progressBar");

window.addEventListener("scroll", () => {

  const scrollTop = window.scrollY;

  const docHeight =
    document.documentElement.scrollHeight -
    window.innerHeight;

  const progress =
    (scrollTop / docHeight) * 100;

  progressBar.style.width =
    progress + "%";

});

/* Accordian */

document.querySelectorAll(".accordion-btn").forEach(btn => {

  btn.addEventListener("click", () => {

    const item = btn.parentElement;

    item.classList.toggle("active");

    const icon = btn.querySelector("span");

    if(item.classList.contains("active")){
      icon.textContent = "−";
    }else{
      icon.textContent = "+";
    }

  });

});