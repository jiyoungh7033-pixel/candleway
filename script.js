// ==================== 네비게이션 메뉴 토글 ====================
const navToggle = document.getElementById('nav-toggle');
const navMenu = document.getElementById('nav-menu');

if (navToggle) {
    navToggle.addEventListener('click', () => {
        navMenu.classList.toggle('show');
        
        // 햄버거 아이콘 애니메이션
        const spans = navToggle.querySelectorAll('span');
        spans[0].style.transform = navMenu.classList.contains('show') 
            ? 'rotate(45deg) translate(5px, 5px)' 
            : 'none';
        spans[1].style.opacity = navMenu.classList.contains('show') ? '0' : '1';
        spans[2].style.transform = navMenu.classList.contains('show') 
            ? 'rotate(-45deg) translate(7px, -6px)' 
            : 'none';
    });
}

// ==================== 네비게이션 링크 클릭 시 메뉴 닫기 ====================
const navLinks = document.querySelectorAll('.nav__link');

navLinks.forEach(link => {
    link.addEventListener('click', () => {
        navMenu.classList.remove('show');
        
        // 햄버거 아이콘 초기화
        if (navToggle) {
            const spans = navToggle.querySelectorAll('span');
            spans[0].style.transform = 'none';
            spans[1].style.opacity = '1';
            spans[2].style.transform = 'none';
        }
    });
});

// ==================== 스크롤 시 헤더 배경 변경 ====================
const header = document.getElementById('header');

window.addEventListener('scroll', () => {
    if (window.scrollY > 50) {
        header.style.boxShadow = '0 2px 20px rgba(0, 0, 0, 0.1)';
    } else {
        header.style.boxShadow = '0 2px 20px rgba(0, 0, 0, 0.05)';
    }
});

// ==================== 스크롤 투 탑 버튼 ====================
const scrollTopBtn = document.getElementById('scroll-top');

window.addEventListener('scroll', () => {
    if (window.scrollY > 400) {
        scrollTopBtn.classList.add('show');
    } else {
        scrollTopBtn.classList.remove('show');
    }
});

scrollTopBtn.addEventListener('click', () => {
    window.scrollTo({
        top: 0,
        behavior: 'smooth'
    });
});

// ==================== 활성 네비게이션 링크 ====================
const sections = document.querySelectorAll('section[id]');

function scrollActive() {
    const scrollY = window.pageYOffset;

    sections.forEach(section => {
        const sectionHeight = section.offsetHeight;
        const sectionTop = section.offsetTop - 100;
        const sectionId = section.getAttribute('id');
        const navLink = document.querySelector(`.nav__link[href*="${sectionId}"]`);

        if (scrollY > sectionTop && scrollY <= sectionTop + sectionHeight) {
            navLink?.classList.add('active');
        } else {
            navLink?.classList.remove('active');
        }
    });
}

window.addEventListener('scroll', scrollActive);

// ==================== 스크롤 애니메이션 (Intersection Observer) ====================
const observerOptions = {
    threshold: 0.15,
    rootMargin: '0px 0px -100px 0px'
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.style.opacity = '1';
            entry.target.style.transform = 'translateY(0)';
        }
    });
}, observerOptions);

// 애니메이션을 적용할 요소들
const animatedElements = document.querySelectorAll(
    '.about__content, .about__image, .product__card, .collection__content, .contact__info, .contact__form'
);

animatedElements.forEach(el => {
    el.style.opacity = '0';
    el.style.transform = 'translateY(30px)';
    el.style.transition = 'opacity 0.8s ease, transform 0.8s ease';
    observer.observe(el);
});

// ==================== 제품 카드 호버 효과 강화 ====================
const productCards = document.querySelectorAll('.product__card');

productCards.forEach(card => {
    card.addEventListener('mouseenter', function() {
        this.style.transform = 'translateY(-15px) scale(1.02)';
    });
    
    card.addEventListener('mouseleave', function() {
        this.style.transform = 'translateY(0) scale(1)';
    });
});

// ==================== 부드러운 스크롤 ====================
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function(e) {
        e.preventDefault();
        const targetId = this.getAttribute('href');
        const targetSection = document.querySelector(targetId);
        
        if (targetSection) {
            const offsetTop = targetSection.offsetTop - 80;
            
            window.scrollTo({
                top: offsetTop,
                behavior: 'smooth'
            });
        }
    });
});

// ==================== 폼 제출 처리 ====================
const contactForm = document.getElementById('contact-form');

if (contactForm) {
    contactForm.addEventListener('submit', function(e) {
        e.preventDefault();
        
        // 폼 데이터 수집
        const formData = new FormData(contactForm);
        
        // 성공 메시지 표시
        alert('문의가 성공적으로 접수되었습니다!\n빠른 시일 내에 답변 드리겠습니다.');
        
        // 폼 초기화
        contactForm.reset();
        
        // 실제 프로젝트에서는 여기서 서버로 데이터 전송
        // fetch('/api/contact', {
        //     method: 'POST',
        //     body: formData
        // })
        // .then(response => response.json())
        // .then(data => console.log(data))
        // .catch(error => console.error('Error:', error));
    });
}

// ==================== 제품 버튼 클릭 이벤트 ====================
const productButtons = document.querySelectorAll('.product__button');

productButtons.forEach(button => {
    button.addEventListener('click', function(e) {
        e.stopPropagation();
        const productCard = this.closest('.product__card');
        const productTitle = productCard.querySelector('.product__title').textContent;
        
        alert(`${productTitle} 제품 상세 페이지로 이동합니다.`);
        
        // 실제 프로젝트에서는 제품 상세 페이지로 이동
        // window.location.href = `/product/${productId}`;
    });
});

// ==================== 페이지 로드 시 초기화 ====================
window.addEventListener('load', () => {
    // 스크롤 위치에 따른 활성 링크 설정
    scrollActive();
    
    // 히어로 섹션 애니메이션 트리거
    const heroElements = document.querySelectorAll('.hero__subtitle, .hero__title, .hero__description, .hero__button, .hero__image');
    heroElements.forEach((el, index) => {
        setTimeout(() => {
            el.style.opacity = '1';
            el.style.transform = 'translateY(0) translateX(0)';
        }, index * 200);
    });
});

// ==================== 디바운스 함수 (성능 최적화) ====================
function debounce(func, wait = 20, immediate = true) {
    let timeout;
    return function() {
        const context = this;
        const args = arguments;
        const later = function() {
            timeout = null;
            if (!immediate) func.apply(context, args);
        };
        const callNow = immediate && !timeout;
        clearTimeout(timeout);
        timeout = setTimeout(later, wait);
        if (callNow) func.apply(context, args);
    };
}

// 스크롤 이벤트에 디바운스 적용
window.addEventListener('scroll', debounce(() => {
    scrollActive();
}));

// ==================== 반응형 이미지 레이지 로딩 (선택사항) ====================
// 이미지가 실제로 있을 경우 사용
// const images = document.querySelectorAll('img[data-src]');
// const imageObserver = new IntersectionObserver((entries, observer) => {
//     entries.forEach(entry => {
//         if (entry.isIntersecting) {
//             const img = entry.target;
//             img.src = img.dataset.src;
//             img.classList.add('loaded');
//             observer.unobserve(img);
//         }
//     });
// });
// images.forEach(img => imageObserver.observe(img));

// ==================== 다크모드 토글 (선택사항) ====================
// 다크모드 기능이 필요한 경우 활성화
// const darkModeToggle = document.getElementById('dark-mode-toggle');
// if (darkModeToggle) {
//     darkModeToggle.addEventListener('click', () => {
//         document.body.classList.toggle('dark-mode');
//         localStorage.setItem('darkMode', 
//             document.body.classList.contains('dark-mode') ? 'enabled' : 'disabled'
//         );
//     });
//     
//     // 로컬 스토리지에서 다크모드 설정 불러오기
//     if (localStorage.getItem('darkMode') === 'enabled') {
//         document.body.classList.add('dark-mode');
//     }
// }

console.log('AROMA NATURA - 웹사이트가 성공적으로 로드되었습니다.');