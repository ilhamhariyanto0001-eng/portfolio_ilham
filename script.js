
// Basic interactivity, GSAP animated entrance, and mobile menu toggle
document.addEventListener('DOMContentLoaded', function(){
  // GSAP intro
  if (window.gsap){
    gsap.from('.title', {y:20, opacity:0, duration:0.8, ease:'power3.out'});
    gsap.from('.lead', {y:10, opacity:0, duration:0.9, delay:0.15});
    gsap.from('.projects-grid .card, .projects-grid .project-item', {y:20, opacity:0, duration:0.7, stagger:0.12, delay:0.25});
  }

  // Simple card hover scale
  document.querySelectorAll('.card, .project-item').forEach(el=>{
    el.addEventListener('mouseenter', ()=> {
      el.style.transform = 'translateY(-6px)';
      el.style.transition = 'transform 0.28s ease';
    });
    el.addEventListener('mouseleave', ()=> {
      el.style.transform = '';
    });
  });

  // Mobile menu
  const menu = document.querySelector('.main-nav');
  const btn = document.getElementById('menuToggle');
  btn && btn.addEventListener('click', ()=>{
    if (menu.style.display === 'flex') menu.style.display = 'none';
    else menu.style.display = 'flex';
  });

  // Make circle media respond to mouse move subtle parallax
  const circle = document.getElementById('circleMedia');
  if (circle){
    circle.addEventListener('mousemove', (e)=>{
      const r = circle.getBoundingClientRect();
      const mx = (e.clientX - r.left) - r.width/2;
      const my = (e.clientY - r.top) - r.height/2;
      circle.style.transform = `rotateX(${ -my/40 }deg) rotateY(${ mx/40 }deg)`;
      circle.style.transition = 'transform 0.05s linear';
    });
    circle.addEventListener('mouseleave', ()=> circle.style.transform = '');
  }
});
