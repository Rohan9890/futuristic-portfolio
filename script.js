// Typewriter Effect
const text = "Welcome to My Futuristic Portfolio 🚀";
let i = 0;

function typeWriter() {
  if (i < text.length) {
    document.getElementById("typewriter").innerHTML += text.charAt(i);
    i++;
    setTimeout(typeWriter, 100);
  }
}

window.onload = typeWriter;

// Contact Form Submit
document.querySelector("form").addEventListener("submit", (e) => {
  e.preventDefault();
  alert("✅ Message sent successfully!");
});
