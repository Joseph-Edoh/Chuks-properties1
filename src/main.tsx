import './index.css';

// Form Handling and UI Logic
document.addEventListener('DOMContentLoaded', () => {
  // Animation Observer
  const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -20px 0px'
  };

  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('is-visible');
        observer.unobserve(entry.target);
      }
    });
  }, observerOptions);

  document.querySelectorAll('.animate-fade-in').forEach(el => {
    // If element is already in view (especially above the fold), reveal it instantly
    const rect = el.getBoundingClientRect();
    if (rect.top < window.innerHeight) {
        el.classList.add('is-visible');
    } else {
        observer.observe(el);
    }
  });

  // Tighten safety net for better perceived performance
  setTimeout(() => {
    document.querySelectorAll('.animate-fade-in').forEach(el => {
      el.classList.add('is-visible');
    });
  }, 1500);

  const contactForm = document.getElementById('contactForm');
  
  if (contactForm) {
    contactForm.addEventListener('submit', (e) => {
      e.preventDefault();
      
      const formData = new FormData(contactForm as HTMLFormElement);
      const data = Object.fromEntries(formData.entries());
      
      console.log('Inquiry Received:', data);
      alert("Inquiry sent! A sales agent will call you soon.");
      (contactForm as HTMLFormElement).reset();
    });
  }

  // Smooth scroll handler
  document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
      e.preventDefault();
      const targetId = this.getAttribute('href');
      if (targetId === '#') return;
      
      const targetElement = document.querySelector(targetId!);
      if (targetElement) {
        const navHeight = document.querySelector('nav')?.offsetHeight || 0;
        window.scrollTo({
          top: targetElement.getBoundingClientRect().top + window.scrollY - navHeight,
          behavior: 'smooth'
        });
      }
    });
  });

  // Navbar scroll effect
  const navbar = document.querySelector('nav');
  window.addEventListener('scroll', () => {
    if (window.scrollY > 50) {
      navbar?.classList.add('py-2', 'shadow-lg');
      navbar?.classList.remove('py-4', 'shadow-md');
    } else {
      navbar?.classList.remove('py-2', 'shadow-lg');
      navbar?.classList.add('py-4', 'shadow-md');
    }
  });

  // Floating WhatsApp Button Injection
  const whatsappFloat = document.createElement('a');
  whatsappFloat.href = "https://wa.me/2348163184936?text=Hello%20ChuksFrank%20Properties,%20I'm%20visiting%20your%20website%20and%20would%20like%20to%20chat%20with%20an%20agent.";
  whatsappFloat.target = "_blank";
  whatsappFloat.className = "fixed bottom-8 right-8 z-[100] bg-[#25D366] text-white w-16 h-16 rounded-full flex items-center justify-center shadow-2xl hover:scale-110 active:scale-95 transition-all duration-300 group";
  whatsappFloat.innerHTML = `
    <i class="fa-brands fa-whatsapp text-3xl"></i>
    <span class="absolute right-full mr-4 bg-primary text-white px-4 py-2 rounded-lg text-xs font-bold whitespace-nowrap opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none shadow-xl">
      Chat with us
    </span>
  `;
  document.body.appendChild(whatsappFloat);
});

