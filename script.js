const menuButton = document.querySelector(".menu-toggle");
const nav = document.querySelector(".nav");
menuButton.addEventListener("click", () => {
  const open = nav.classList.toggle("open");
  menuButton.setAttribute("aria-expanded", String(open));
});
nav.querySelectorAll("a").forEach(link => link.addEventListener("click", () => {
  nav.classList.remove("open");
  menuButton.setAttribute("aria-expanded", "false");
}));
document.getElementById("year").textContent = new Date().getFullYear();

document.getElementById("bookingForm").addEventListener("submit", event => {
  event.preventDefault();
  const data = new FormData(event.currentTarget);
  const subject = encodeURIComponent("Event inquiry — Shahida & Sons");
  const body = encodeURIComponent(
`New event inquiry

Name: ${data.get("name")}
Phone / WhatsApp: ${data.get("phone")}
Email: ${data.get("email")}
Event type: ${data.get("eventType")}
Event date: ${data.get("date")}
Details: ${data.get("message")}

Please contact me to discuss this event.`
  );
  // Replace this placeholder with the company's real email address before launch.
  window.location.href = `mailto:your-email@example.com?subject=${subject}&body=${body}`;
});