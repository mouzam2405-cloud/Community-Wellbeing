/*
   MULTIPLE READ MORE SYSTEM
*/

const buttons = document.querySelectorAll("#readMoreBtn");
const texts = document.querySelectorAll("#moreText");

buttons.forEach((btn, index) => {
  let expanded = false;
  const moreText = texts[index];

  /* 
     SET INITIAL COLOR 
  */
  btn.style.color = "#007BFF"; 

  /* 
     CLICK 
  */
  btn.addEventListener("click", () => {
    expanded = !expanded;

    if (expanded) {
      moreText.style.display = "inline";
      btn.textContent = "Read Less";
      btn.style.color = "red";        
    } else {
      moreText.style.display = "none";
      btn.textContent = "Read More";
      btn.style.color = "#007BFF";   
    }
  });

  /* 
     HOVER EFFECT 
  */
  btn.addEventListener("mouseenter", () => {
    btn.style.textDecoration = "underline";
  });

  btn.addEventListener("mouseleave", () => {
    btn.style.textDecoration = "none";
  });
});

const backBtn = document.getElementById("backBtn");

/* 
   CLICK FUNCTION 
*/
backBtn.addEventListener("click", () => {
  window.history.back();
});

/* 
   HOVER EFFECT 
*/
backBtn.addEventListener("mouseenter", () => {
  backBtn.style.background = "#6B8F71";
  backBtn.style.transform = "scale(1.05)";
});

backBtn.addEventListener("mouseleave", () => {
  backBtn.style.background = "#9B89B4";
  backBtn.style.transform = "scale(1)";
});