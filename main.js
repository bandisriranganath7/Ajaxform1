const form = document.getElementById("contactForm");
const list = document.getElementById("contactList");

form.addEventListener("submit", function(e) {
  e.preventDefault(); // Stop page from reloading

  // Get the values from the form
  const name = form.name.value;
  const email = form.email.value;

  // Add the contact to the list
  list.innerHTML += `<li>${name} — ${email}</li>`;

  // Clear the form
  form.reset();
});s