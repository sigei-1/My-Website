// Mobile navigation
const menuToggle = document.getElementById("menuToggle");
const navMenu = document.getElementById("navMenu");

menuToggle.addEventListener("click", () => {
  const isOpen = navMenu.classList.toggle("open");
  menuToggle.setAttribute("aria-expanded", isOpen);
  menuToggle.textContent = isOpen ? "✕" : "☰";
});

// Close the mobile menu after choosing a section
document.querySelectorAll("#navMenu a").forEach((link) => {
  link.addEventListener("click", () => {
    navMenu.classList.remove("open");
    menuToggle.setAttribute("aria-expanded", "false");
    menuToggle.textContent = "☰";
  });
});

// Open WhatsApp with a ready-to-send enquiry
const whatsappNumber = "254710543557"; // Change this if the bakery number changes

document.querySelectorAll("[data-item]").forEach((button) => {
  button.addEventListener("click", () => {
    const item = button.dataset.item;
    const message = `Hello Lynteva Bakes! I'd like to enquire about ordering a ${item}. Please share the available sizes and details.`;
    const whatsappUrl = `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(message)}`;
    window.open(whatsappUrl, "_blank", "noopener");
  });
});

// Automatically update the footer year
document.getElementById("year").textContent = new Date().getFullYear();
