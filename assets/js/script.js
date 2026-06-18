document.addEventListener('DOMContentLoaded', function() {

  const slides = document.querySelectorAll('.slide');
  const dots = document.querySelectorAll('.dot');
  let currentSlide = 0;
  

 function showSlide(index) {


  slides.forEach(slide => slide.classList.remove('active'));
  dots.forEach(dot => dot.classList.remove('active'));

  slides[index].classList.add('active');
  dots[index].classList.add('active');
  currentSlide = index;
}

  

  dots.forEach((dot, index) => {
    dot.addEventListener('click', () => {
      showSlide(index);
    });
  });
  

  let slideInterval = setInterval(() => {
    let nextSlide = (currentSlide + 1) % slides.length;
    showSlide(nextSlide);
  }, 5000); 
  

  const hero = document.querySelector('.hero');
  hero.addEventListener('mouseenter', () => {
    clearInterval(slideInterval);
  });
  
  hero.addEventListener('mouseleave', () => {
    slideInterval = setInterval(() => {
      let nextSlide = (currentSlide + 1) % slides.length;
      showSlide(nextSlide);
    }, 5000);
  });
  

  let lastScrollY = window.scrollY;
  const navbar = document.querySelector('.navbar');
  
  if (navbar) {
    window.addEventListener('scroll', () => {
      const currentScrollY = window.scrollY;
      
      if (currentScrollY > lastScrollY && currentScrollY > 100) {
        navbar.classList.add('hide');
      } else {
        navbar.classList.remove('hide');
      }
      
      lastScrollY = currentScrollY;
    });
  }
});
