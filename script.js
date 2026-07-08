//Плавный скролл
const menuLinks = document.querySelectorAll('.nav-menu a');

menuLinks.forEach(link => {
    link.addEventListener('click', (event) => {
        event.preventDefault(); 
        
        const targetId = link.getAttribute('href');
        const targetSection = document.querySelector(targetId);
        
        targetSection.scrollIntoView({
            behavior: 'smooth',
            block: 'start'
        });
    });
});

//Авто подсветка скролла
const sections = document.querySelectorAll('.section');

window.addEventListener('scroll', () => {
    let currentSectionId = '';

    sections.forEach(section => {
        const sectionTop = section.offsetTop;
        const sectionHeight = section.clientHeight;
        

        if (window.pageYOffset >= (sectionTop - sectionHeight / 3)) {
            currentSectionId = section.getAttribute('id');
        }
    });

    menuLinks.forEach(link => {
        link.classList.remove('active');
        if (link.getAttribute('href') === `#${currentSectionId}`) {
            link.classList.add('active');
        }
    });
});



//Калькулятор конвертации валют
const kztInput = document.getElementById('kzt-input');
const jpyResult = document.getElementById('jpy-result');

const EXCHANGE_RATE = 0.31;

kztInput.addEventListener('input', () => {
    const kztAmount = parseFloat(kztInput.value);

    if (isNaN(kztAmount) || kztAmount <= 0) {
        jpyResult.textContent = '0 ￥';
        return;
    }
    const jpyAmount = kztAmount * EXCHANGE_RATE;

    jpyResult.textContent = `${jpyAmount.toLocaleString('ru-RU', { maximumFractionDigits: 2 })} ￥`;
});