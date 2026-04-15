/*
   INPUT HOVER EFFECTS 
*/
document.querySelectorAll("#bookingForm input").forEach(input => {

  input.addEventListener("mouseenter", () => {
    input.style.border = "2px solid #9B89B4";
    input.style.transform = "scale(1.03)";
  });

  input.addEventListener("mouseleave", () => {
    input.style.border = "1px solid #ccc";
    input.style.transform = "scale(1)";
  });

});


/* 
   BUTTON HOVER 
*/
const bookBtn = document.getElementById("bookBtn");

bookBtn.addEventListener("mouseenter", () => {
  bookBtn.style.background = "#6B8F71";
  bookBtn.style.transform = "scale(1.08)";
  bookBtn.style.boxShadow = "0 8px 20px rgba(0,0,0,0.2)";
});

bookBtn.addEventListener("mouseleave", () => {
  bookBtn.style.background = "#9B89B4";
  bookBtn.style.transform = "scale(1)";
  bookBtn.style.boxShadow = "none";
});



/* =========================
   BOOKING SYSTEM POPUP
========================= */

const bookingForm = document.getElementById("bookingForm");
const bookingModal = document.getElementById("bookingModal");
const bookingPopupMsg = document.getElementById("bookingPopupMsg");
const closeBookingModal = document.getElementById("closeBookingModal");

bookingForm.addEventListener("submit", function(e) {
  e.preventDefault();

  const name = document.getElementById("userName").value.trim();
  const email = document.getElementById("userEmail").value.trim();
  const seats = document.getElementById("seats").value;

  if (name === "" || email === "" || seats === "") {
    alert("Please fill all fields");
    return;
  }

  if (seats <= 0 || seats > 3) {
    alert("Maximum 3 seats allowed");
    return;
  }

  bookingPopupMsg.textContent =
    "Thank you " + name + "! Your booking for " +
    seats + " seat(s) has been confirmed.";

  bookingModal.style.display = "flex";

  /* Clear form */
  this.reset();
});

/* Close popup */
closeBookingModal.addEventListener("click", () => {
  bookingModal.style.display = "none";
});



/* 
   MESSAGE DISPLAY FUNCTION
*/
function showMessage(msg, color) {
  const message = document.getElementById("bookingMsg");

  message.textContent = msg;
  message.style.color = color;

  /* 
  ANIMATION 
  */
  message.style.opacity = "0";
  message.style.transform = "translateY(10px)";

  setTimeout(() => {
    message.style.transition = "all 0.3s ease";
    message.style.opacity = "1";
    message.style.transform = "translateY(0)";
  }, 50);
}

/*
Back Button
*/
document.querySelectorAll("button").forEach(btn => {
  btn.addEventListener("mouseenter", () => {
    btn.style.opacity = "0.8";
  });

  btn.addEventListener("mouseleave", () => {
    btn.style.opacity = "1";
  });
});

/* 
   DATE PICKER
 */
const eventDate = document.getElementById("eventDate");
const dateMsg = document.getElementById("dateMsg");

/* 
   Set today as minimum selectable date 
   */
const today = new Date().toISOString().split("T")[0];
eventDate.min = today;

eventDate.addEventListener("mouseenter", () => {
  eventDate.style.border = "2px solid #9B89B4";
  eventDate.style.transform = "scale(1.03)";
});

eventDate.addEventListener("mouseleave", () => {
  eventDate.style.border = "1px solid #ccc";
  eventDate.style.transform = "scale(1)";
});
