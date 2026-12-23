const contactForm = document.getElementById("contactForm");
contactForm.addEventListener("submit", function (event) {
  event.preventDefault();
  alert("Thanks for contacting SCOTT.! This is a demo form; no message was sent to a server.");
  contactForm.reset();
});
