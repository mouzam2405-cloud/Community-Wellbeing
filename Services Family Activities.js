/* 
   BACK BUTTON 
*/
document.getElementById("backBtn").onclick = () => window.history.back();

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

/*
   CARD HOVER
*/
document.querySelectorAll(".activity-card").forEach(card => {
  card.addEventListener("mouseenter", () => {
    card.style.transform = "translateY(-10px) scale(1.03)";
    card.style.boxShadow = "0 15px 25px rgba(0,0,0,0.2)";
  });

  card.addEventListener("mouseleave", () => {
    card.style.transform = "translateY(0) scale(1)";
    card.style.boxShadow = "0 6px 15px rgba(0,0,0,0.1)";
  });
});

/*
   READ MORE 
*/
document.querySelectorAll(".readMoreBtn").forEach(btn => {

  let expanded = false;
  const moreText = btn.previousElementSibling.querySelector(".moreText");

  btn.style.color = "#007BFF";

  btn.addEventListener("click", (e) => {
    e.stopPropagation();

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

  btn.addEventListener("mouseenter", () => {
    btn.style.textDecoration = "underline";
  });

  btn.addEventListener("mouseleave", () => {
    btn.style.textDecoration = "none";
  });
});

/* 
   MODAL 
*/
const modal = document.getElementById("modal");
const modalImg = document.getElementById("modalImg");
const modalText = document.getElementById("modalText");

document.querySelectorAll(".activity-card").forEach(card => {

  card.addEventListener("click", () => {

    modal.style.display = "flex";

    modalImg.src = card.querySelector("img").src;

    const shortText = card.querySelector("p").childNodes[0].textContent;
    const moreText = card.querySelector(".moreText").textContent;

    modalText.textContent = shortText + " " + moreText;
  });

});

/* 
   CLOSE 
*/
document.getElementById("closeModal").onclick = () => {
  modal.style.display = "none";
};