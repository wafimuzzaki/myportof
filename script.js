
/* script.js - typing effect, reveal on scroll, skills animation, modal for project details */

document.addEventListener('DOMContentLoaded', ()=>{

  // Typing effect for role text
  const phrases = [
    'a Future Machine Learning Engineer',
    'a Web Developer',
    'a Tech Enthusiast'
  ];
  const typedEl = document.getElementById('typed');
  let pIndex = 0, cIndex = 0, deleting = false;
  function typeLoop(){
    const current = phrases[pIndex];
    if(!deleting){
      cIndex++;
      typedEl.textContent = current.slice(0,cIndex);
      if(cIndex === current.length){ setTimeout(()=> deleting = true, 1000); }
    } else {
      cIndex--;
      typedEl.textContent = current.slice(0,cIndex);
      if(cIndex === 0){ deleting = false; pIndex = (pIndex+1) % phrases.length; }
    }
    setTimeout(typeLoop, deleting ? 50 : 80);
  }
  setTimeout(typeLoop, 600);

  // Reveal on scroll
  const revealEls = document.querySelectorAll('.reveal');
  const reveal = ()=>{
    const top = window.innerHeight * 0.85;
    revealEls.forEach(el=>{
      const r = el.getBoundingClientRect();
      if(r.top < top){
        el.style.opacity = 1;
        el.style.transform = 'translateY(0)';
      }
    });
  };
  reveal();
  window.addEventListener('scroll', reveal);
  window.addEventListener('resize', reveal);

  // Animate skill bars when visible
  const bars = document.querySelectorAll('.bar-fill');
  const animateBars = ()=>{
    bars.forEach(b=>{
      const target = b.getAttribute('data-width');
      const r = b.getBoundingClientRect();
      if(r.top < window.innerHeight && (b.style.width === '' || b.style.width === '0px')){
        b.style.width = target + '%';
      }
    });
  };
  animateBars();
  window.addEventListener('scroll', animateBars);
  window.addEventListener('resize', animateBars);

  // Modal project details
  const modal = document.getElementById('modal');
  const modalImg = document.getElementById('modalImg');
  const modalTitle = document.getElementById('modalTitle');
  const modalTech = document.getElementById('modalTech');
  const modalDesc = document.getElementById('modalDesc');
  const modalPurpose = document.getElementById('modalPurpose');
  const modalClose = document.getElementById('modalClose');

  document.querySelectorAll('.card').forEach(card=>{
    card.addEventListener('click', ()=>{
      const img = card.getAttribute('data-img');
      const title = card.getAttribute('data-title');
      const tech = card.getAttribute('data-tech');
      const desc = card.getAttribute('data-desc');
      const purpose = card.getAttribute('data-purpose');
      modalImg.src = img;
      modalTitle.textContent = title;
      modalTech.textContent = tech;
      modalDesc.textContent = desc;
      modalPurpose.innerHTML = '<strong>Tujuan:</strong> ' + purpose;
      modal.setAttribute('aria-hidden','false');
      document.body.style.overflow = 'hidden';
    });
  });

  modalClose.addEventListener('click', ()=>{
    modal.setAttribute('aria-hidden','true');
    document.body.style.overflow = '';
  });
  modal.addEventListener('click', (e)=>{
    if(e.target === modal){
      modal.setAttribute('aria-hidden','true');
      document.body.style.overflow = '';
    }
  });

  // Nav toggle mobile
  const navToggle = document.querySelector('.nav-toggle');
  const navLinks = document.querySelector('.nav-links');
  navToggle && navToggle.addEventListener('click', ()=>{
    if(navLinks.style.display === 'flex') navLinks.style.display = 'none';
    else navLinks.style.display = 'flex';
  });

  // Contact form mock send
  const sendBtn = document.getElementById('sendBtn');
  sendBtn.addEventListener('click', ()=>{
    sendBtn.textContent = 'Mengirim...';
    sendBtn.disabled = true;
    setTimeout(()=>{
      sendBtn.textContent = 'Terkirim ✓';
      setTimeout(()=>{ sendBtn.textContent = 'Kirim Pesan'; sendBtn.disabled = false; }, 1600);
    }, 1200);
  });

});
