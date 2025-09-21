function showSection(id) {
  const sections = document.querySelectorAll('.section');
  sections.forEach(section => section.style.display = 'none');
  document.getElementById(id).style.display = 'block';
}

// Slideshow logic
let slideIndex = 0;
const slides = document.getElementsByClassName("slide");

function showSlides() {
  if (!slides.length) return;
  for (let i = 0; i < slides.length; i++) {
    slides[i].style.display = "none";
  }
  slideIndex++;
  if (slideIndex > slides.length) { slideIndex = 1; }
  slides[slideIndex - 1].style.display = "block";
  setTimeout(showSlides, 3000); // Change image every 3 seconds
}

// Verse of the Day logic
const dailyVerses = [
  '"Let everything that has breath praise the Lord." : Psalm 150:6',
  '"Trust in the Lord with all your heart and lean not on your own understanding." : Proverbs 3:5',
  '"I can do all things through Christ who strengthens me." : Philippians 4:13',
  '"For I know the plans I have for you, declares the Lord..." : Jeremiah 29:11',
  '"The Lord is my shepherd; I shall not want." : Psalm 23:1',
  '"Be strong and courageous. Do not be afraid..." : Joshua 1:9',
  '"Cast all your anxiety on Him because He cares for you." : 1 Peter 5:7'
];

function showDailyVerse() {
  const verseElement = document.getElementById("dailyVerse");
  if (verseElement) {
    const index = new Date().getDay(); // Sunday = 0, Monday = 1, etc.
    verseElement.textContent = dailyVerses[index];
  }
}

// Search logic
function setupSearch() {
  const searchBtn = document.getElementById("searchBtn");
  if (searchBtn) {
    searchBtn.addEventListener("click", function () {
      const query = document.getElementById("tabInput").value.toLowerCase();
      const sections = document.querySelectorAll(".section");

      let found = false;

      sections.forEach(section => {
        const text = section.textContent.toLowerCase();
        if (text.includes(query)) {
          showSection(section.id);
          found = true;
        }
      });

      if (!found) {
        alert("No matching content found.");
      }
    });
  }
}

// Lightbox functionality for photo library
document.addEventListener("DOMContentLoaded", function() {
  const images = document.querySelectorAll('.photo-library img');
  const lightbox = document.getElementById('lightbox');
  const lightboxImg = document.getElementById('lightboxImg');
  const lightboxClose = document.getElementById('lightboxClose');

  images.forEach(img => {
    img.addEventListener('click', function() {
      lightboxImg.src = this.src;
      lightbox.style.display = 'flex';
    });
  });

  lightboxClose.addEventListener('click', function() {
    lightbox.style.display = 'none';
    lightboxImg.src = '';
  });

  // Optional: close lightbox when clicking outside the image
  lightbox.addEventListener('click', function(e) {
    if (e.target === lightbox) {
      lightbox.style.display = 'none';
      lightboxImg.src = '';
    }
  });
});

// Initialize everything once DOM is ready
document.addEventListener("DOMContentLoaded", () => {
  showSection('home');
  showSlides();
  showDailyVerse(); // <-- This ensures the verse appears
  setupSearch();
});

// Enhanced button click effects
document.addEventListener('DOMContentLoaded', function() {
  // Add ripple effect to buttons
  const buttons = document.querySelectorAll('.nav-button, .search-box button');

  buttons.forEach(button => {
    button.addEventListener('click', function(e) {
      const ripple = document.createElement('span');
      const rect = this.getBoundingClientRect();
      const size = Math.max(rect.width, rect.height);
      const x = e.clientX - rect.left - size / 2;
      const y = e.clientY - rect.top - size / 2;

      ripple.style.width = ripple.style.height = size + 'px';
      ripple.style.left = x + 'px';
      ripple.style.top = y + 'px';
      ripple.classList.add('ripple');

      this.appendChild(ripple);

      setTimeout(() => {
        ripple.remove();
      }, 600);
    });
  });

  // Add CSS for ripple effect
  const style = document.createElement('style');
  style.textContent = `
    .ripple {
      position: absolute;
      border-radius: 50%;
      background: rgba(255, 255, 255, 0.6);
      transform: scale(0);
      animation: ripple-animation 0.6s linear;
      pointer-events: none;
    }

    @keyframes ripple-animation {
      to {
        transform: scale(4);
        opacity: 0;
      }
    }
  `;
  document.head.appendChild(style);
});

// Smooth scroll for navigation
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
  anchor.addEventListener('click', function (e) {
    e.preventDefault();
    const target = document.querySelector(this.getAttribute('href'));
    if (target) {
      target.scrollIntoView({
        behavior: 'smooth',
        block: 'start'
      });
    }
  });
});

// Intersection Observer for scroll animations
const observerOptions = {
  threshold: 0.1,
  rootMargin: '0px 0px -50px 0px'
};

const observer = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('animate-in');
    }
  });
}, observerOptions);

// Observe all sections for animation
document.querySelectorAll('.section').forEach(section => {
  observer.observe(section);
});

// Add animation styles
const animationStyles = document.createElement('style');
animationStyles.textContent = `
  .animate-in {
    animation: slideInUp 0.8s ease-out forwards;
  }

  @keyframes slideInUp {
    from {
      opacity: 0;
      transform: translateY(50px);
    }
    to {
      opacity: 1;
      transform: translateY(0);
    }
  }
`;
document.head.appendChild(animationStyles);

// Initialize everything once DOM is ready
document.addEventListener("DOMContentLoaded", () => {
  showSection('home');
  showSlides();
  showDailyVerse(); // <-- This ensures the verse appears
  setupSearch();
});
