document.addEventListener("DOMContentLoaded", () => {
  initTypingEffect();
});

function initTypingEffect() {
  const roleText = document.getElementById("role-text");
  if (!roleText) return;

  const roles = [
    "Computer Science Student",
    "Videographer",
    "Content Creator",
  ];

  let roleIndex = 0;
  let charIndex = 0;
  const typingSpeed = 50;
  const eraseSpeed = 40;
  const delayBetween = 1000;

  function type() {
    const currentRole = roles[roleIndex];
    if (charIndex < currentRole.length) {
      roleText.textContent = currentRole.substring(0, charIndex + 1);
      charIndex++;
      setTimeout(type, typingSpeed);
    } else {
      setTimeout(erase, delayBetween);
    }
  }

  function erase() {
    const currentRole = roles[roleIndex];
    if (charIndex > 0) {
      roleText.textContent = currentRole.substring(0, charIndex - 1);
      charIndex--;
      setTimeout(erase, eraseSpeed);
    } else {
      roleIndex = (roleIndex + 1) % roles.length;
      setTimeout(type, 400);
    }
  }

  roleText.textContent = "";
  setTimeout(type, 700);
}