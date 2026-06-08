// Mobil menyu (Burger) interaktivligi
const burger = document.querySelector('.burger');
const nav = document.querySelector('.nav-links');

if (burger) {
    burger.addEventListener('click', () => {
        nav.classList.toggle('nav-active');
        // Burger chiziqlari animatsiyasi
        burger.classList.toggle('toggle');
    });
}

// Menyu linklari bosilganda mobil menyuni avtomatik yopish
const navItems = document.querySelectorAll('.nav-links a');
navItems.forEach(item => {
    item.addEventListener('click', () => {
        if(nav.classList.contains('nav-active')) {
            nav.classList.remove('nav-active');
        }
    });
});

// Kontakt formasi yuborilganda alert chiqarish
const contactForm = document.getElementById('contact-form');
if (contactForm) {
    contactForm.addEventListener('submit', (e) => {
        e.preventDefault();
        alert('Rahmat! Xabaringiz muvaffaqiyatli qabul qilindi. Tez orada Izzatbek siz bilan bog‘lanadi.');
        contactForm.reset();
    });
}