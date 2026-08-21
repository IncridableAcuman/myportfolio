// Mobil menyu toggleri
const burger = document.querySelector('.burger');
const nav = document.querySelector('.nav-links');

if (burger) {
    burger.addEventListener('click', () => {
        nav.classList.toggle('nav-active');
        burger.classList.toggle('toggle');
    });
}

// Menyu linki bosilganda avtomatik yopish
document.querySelectorAll('.nav-links a').forEach(item => {
    item.addEventListener('click', () => {
        if (nav.classList.contains('nav-active')) {
            nav.classList.remove('nav-active');
        }
    });
});

// Canvas Sinus Signal Animation (Signal Processing sohasiga mos ravishda)
const canvas = document.getElementById('signal-canvas');
if (canvas) {
    const ctx = canvas.getContext('2d');
    let step = 0;

    function resizeCanvas() {
        canvas.width = window.innerWidth;
        canvas.height = window.innerHeight;
    }
    
    window.addEventListener('resize', resizeCanvas);
    resizeCanvas();

    function drawSignal() {
        ctx.clearRect(0, 0, canvas.width, canvas.height);
        
        ctx.beginPath();
        ctx.lineWidth = 1.5;
        ctx.strokeStyle = '#06b6d4';

        const height = canvas.height / 2;
        const width = canvas.width;
        
        for (let x = 0; x < width; x++) {
            // Bir nechta sinus to'lqinlarini birlashtirish (Signal Simulation)
            const y = Math.sin(x * 0.008 + step) * 40 + 
                      Math.sin(x * 0.003 + step * 0.5) * 60 + height;
            
            if (x === 0) {
                ctx.moveTo(x, y);
            } else {
                ctx.lineTo(x, y);
            }
        }
        
        ctx.stroke();
        step += 0.02;
        requestAnimationFrame(drawSignal);
    }

    drawSignal();
}

// Formani yuborish handler
const contactForm = document.getElementById('contact-form');
if (contactForm) {
    contactForm.addEventListener('submit', (e) => {
        e.preventDefault();
        alert('Rahmat! Xabaringiz qabul qilindi. Tez orada Izzatbek siz bilan bog‘lanadi.');
        contactForm.reset();
    });
}