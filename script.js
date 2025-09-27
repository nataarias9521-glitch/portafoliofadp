// Capturamos el formulario
const form = document.getElementById("contactForm");

form.addEventListener("submit", function(event) {
  event.preventDefault();

  const name = document.getElementById("name").value;
  const email = document.getElementById("email").value;
  const message = document.getElementById("message").value;

  alert(`Gracias ${name}, tu mensaje ha sido enviado con éxito!`);

  // Reseteamos formulario
  form.reset();
});
