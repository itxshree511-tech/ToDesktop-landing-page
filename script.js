
const navdailog = document.getElementById("nav-dailog");

function handelmenu() {
    navdailog.classList.toggle('hidden');

}

function setupIntersectionObserver(element, isLTR, speed) {

  let ticking = false;

  function scrollHandler() {
    if (!ticking) {
      window.requestAnimationFrame(() => {

        const section = document.getElementById("container-group");
        const rect = section.getBoundingClientRect();
        const windowHeight = window.innerHeight;

        if (rect.top < windowHeight && rect.bottom > 0) {

          const progress = (windowHeight - rect.top) / windowHeight;
          const direction = isLTR ? 1 : -1;

          // 🔥 Important: Movement limit so it never breaks width
          const maxMove = 120; 
          const move = Math.min(progress * maxMove * speed, maxMove);

          element.style.transform =
            `translateX(${move * direction}px)`;
        }

        ticking = false;
      });

      ticking = true;
    }
  }

  const intersectionCallback = (entries) => {
    const isIntersecting = entries[0].isIntersecting;
    if (isIntersecting) {
      window.addEventListener('scroll', scrollHandler);
    } else {
      window.removeEventListener('scroll', scrollHandler);
    }
  };

  const observer = new IntersectionObserver(intersectionCallback);
  observer.observe(element);
}


// Your original IDs untouched
const line1 = document.getElementById('line-1');
const line2 = document.getElementById('line-2');
const line3 = document.getElementById('line-3');

setupIntersectionObserver(line1, true, 1);
setupIntersectionObserver(line2, false, 1);
setupIntersectionObserver(line3, true, 1);

// line scrolling animation 

const lines = document.getElementById("lines");

// Already repeated content in HTML
let position = 0;
let speed = 0;
const maxSpeed = 20; // max scroll speed
const decay = 0.95;  // speed decay for natural stop

// Wheel event changes speed
window.addEventListener("wheel", (e) => {
  speed += e.deltaY > 0 ? -5 : 5;

  // Clamp speed
  if (speed > maxSpeed) speed = maxSpeed;
  if (speed < -maxSpeed) speed = -maxSpeed;
});

// Animation loop
function animate() {
  const totalWidth = lines.scrollWidth / 3; // adjust for repeated content

  // Move position by current speed
  position += speed;

  // Seamless loop
  if (position <= -totalWidth) position += totalWidth;
  if (position >= 0) position -= totalWidth;

  lines.style.transform = `translateX(${position}px)`;

  // Gradually reduce speed for smooth stop
  speed *= decay;

  requestAnimationFrame(animate);
}

animate();

const dtelement = document.querySelectorAll('dt');

dtelement.forEach(element => {
  element.addEventListener('click', () => {
    const ddid = element.getAttribute('aria-controls');
    const ddelement = document.getElementById(ddid);

    const icon = element.querySelector('i'); // icon dt ke andar hai

    ddelement.classList.toggle('hidden');
    icon.classList.toggle('-rotate-180');
  });
});