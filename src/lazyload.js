const lazyims = document.querySelectorAll('.lazy');

const observer = new IntersectionObserver((entries, observer) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      let img = entry.target;
      img.src = img.dataset.src;
      img.classList.remove('loading');
      img.classList.add('loaded');
      observer.unobserve(entry.target);
    }
  });
});

lazyims.forEach(img => observer.observe(img));
