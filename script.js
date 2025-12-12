// 1. Эффект печатающегося текста (Typing Effect)
const textElement = document.querySelector('.type-text');
const texts = ["Landing Pages", "Chatbots", "Online Stores", "Websites"];
let count = 0;
let index = 0;
let currentText = "";
let letter = "";

(function type() {
    if (count === texts.length) {
        count = 0;
    }
    currentText = texts[count];
    letter = currentText.slice(0, ++index);

    textElement.textContent = letter;

    if (letter.length === currentText.length) {
        count++;
        index = 0;
        setTimeout(type, 2000); // Пауза перед следующим словом
    } else {
        setTimeout(type, 100); // Скорость печати
    }
})();

// 2. Плавная прокрутка (Smooth Scroll)
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        document.querySelector(this.getAttribute('href')).scrollIntoView({
            behavior: 'smooth'
        });
    });
});

// 3. Анимация появления при скролле (Scroll Reveal)
const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
        if (entry.isIntersecting) {
            entry.target.style.opacity = 1;
            entry.target.style.transform = 'translateY(0)';
            entry.target.style.transition = 'all 0.6s ease-out';
        }
    });
});

const hiddenElements = document.querySelectorAll('.card');
hiddenElements.forEach((el) => observer.observe(el));