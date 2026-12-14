const menuToggle = document.getElementById("menuToggle");
const navLinks = document.getElementById("navLinks");

menuToggle.addEventListener("click", () => {
  const isOpen = navLinks.classList.toggle("open");
  menuToggle.setAttribute("aria-expanded", String(isOpen));
  menuToggle.setAttribute("aria-label", isOpen ? "Close navigation" : "Open navigation");
});

document.querySelectorAll("#navLinks a").forEach((link) => {
  link.addEventListener("click", () => {
    navLinks.classList.remove("open");
    menuToggle.setAttribute("aria-expanded", "false");
  });
});

document.getElementById("year").textContent = new Date().getFullYear();

document.getElementById("contactForm").addEventListener("submit", (event) => {
  event.preventDefault();

  // Replace this address with your real business email before publishing.
  const recipient = "riyaprabhkar96@gmail.com";
  const name = document.getElementById("name").value.trim();
  const email = document.getElementById("email").value.trim();
  const service = document.getElementById("service").value;
  const message = document.getElementById("message").value.trim();

  const subject = encodeURIComponent(`Portfolio enquiry: ${service}`);
  const body = encodeURIComponent(
    `Hi,\n\nMy name is ${name}.\nMy email: ${email}\nService needed: ${service}\n\nMessage:\n${message}`
  );

  document.getElementById("formHint").textContent =
    "Your email app should open with the enquiry. Send the email there to complete your message.";

  window.location.href = `mailto:${recipient}?subject=${subject}&body=${body}`;
});
