
const canvas = document.getElementById('bubbles');
const ctx = canvas.getContext('2d');

canvas.width = window.innerWidth;
canvas.height = window.innerHeight;

let bubbles = [];

for (let i = 0; i < 50; i++) {
  bubbles.push({
    x: Math.random() * canvas.width,
    y: Math.random() * canvas.height,
    r: Math.random() * 8 + 2,
    dx: (Math.random() - 0.5) * 1.5,
    dy: (Math.random() - 0.5) * 1.5,
    color: `rgba(0, 170, 225, ${Math.random()})`
  });
}

function draw() {
  ctx.clearRect(0, 0, canvas.width, canvas.height);
  bubbles.forEach(bubble => {
    ctx.beginPath();
    ctx.arc(bubble.x, bubble.y, bubble.r, 0, Math.PI * 2);
    ctx.fillStyle = bubble.color;
    ctx.fill();

    bubble.x += bubble.dx;
    bubble.y += bubble.dy;

    if (bubble.x + bubble.r > canvas.width || bubble.x - bubble.r < 0) {
      bubble.dx *= -1;
    }
    if (bubble.y + bubble.r > canvas.height || bubble.y - bubble.r < 0) {
      bubble.dy *= -1;
    }
  });

  requestAnimationFrame(draw);
}

draw();

window.addEventListener('resize', () => {
  canvas.width = window.innerWidth;
  canvas.height = window.innerHeight;
});


// Hamburger toggle
const hamburger = document.getElementById('hamburger');
const navLinks = document.getElementById('navLinks');

hamburger.addEventListener('click', () => {
  navLinks.classList.toggle('show');
});

async function handleSubmit(event) {
  event.preventDefault();

  const form = document.getElementById('contact-form');
  const formMessage = document.getElementById('form-message');
  const formData = new FormData(form);

  try {
    const response = await fetch(form.action, {
      method: form.method,
      body: formData,
      headers: {
        'Accept': 'application/json'
      }
    });

    if (response.ok) {
      form.reset();
      formMessage.textContent = "✅ Thank you! Your message has been sent.";
      formMessage.classList.add("active");

      setTimeout(() => {
        formMessage.classList.remove("active");
        formMessage.textContent = "";
      }, 3000);
    } else {
      formMessage.textContent = "❌ Oops! Something went wrong.";
      formMessage.classList.add("active");
    }
  } catch (error) {
    formMessage.textContent = "⚠️ Network error. Please try again.";
    formMessage.classList.add("active");
  }
}
