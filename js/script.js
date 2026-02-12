// ================================
// 3D TILT HOVER EFFECT
// ================================

const tiltCard = document.querySelector('.tilt-card');

if (tiltCard) {
  const height = tiltCard.offsetHeight;
  const width = tiltCard.offsetWidth;

  tiltCard.addEventListener('mousemove', (e) => {
    const xVal = e.layerX;
    const yVal = e.layerY;

    const yRotation = ((xVal - width / 2) / width) * 20;
    const xRotation = ((yVal - height / 2) / height) * -20;

    const transformStyle = `
      perspective(1000px)
      rotateX(${xRotation}deg)
      rotateY(${yRotation}deg)
      scale(1.05)
    `;

    tiltCard.style.transform = transformStyle;
  });

  tiltCard.addEventListener('mouseleave', () => {
    tiltCard.style.transform = `
      perspective(1000px)
      rotateX(0deg)
      rotateY(0deg)
      scale(1)
    `;
  });
}

function initHeroSlider() {
  const slides = document.querySelectorAll('.slide');
  let current = 0;

  setInterval(() => {
    slides[current].classList.remove('active');
    current = (current + 1) % slides.length;
    slides[current].classList.add('active');
  }, 5000); // Change image every 5 seconds
}

// Call this function when the page loads
initHeroSlider();
// ================================
// OPTIONAL: PREVENT FORM RELOAD
// ================================

const form = document.querySelector('.contact-form');
if (form) {
  form.addEventListener('submit', (e) => {
    e.preventDefault();
    alert('Message sent! (Demo only)');
    form.reset();
  });
}
