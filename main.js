// Main JS

document.addEventListener('DOMContentLoaded', () => {
  const header = document.querySelector('.site-header');
  const scrollThreshold = 50;

  // Header Scroll Effect
  window.addEventListener('scroll', () => {
    if (window.scrollY > scrollThreshold) {
      header.classList.add('scrolled');
    } else {
      header.classList.remove('scrolled');
    }
  });

  // Smooth Scroll for Anchors
  document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
      e.preventDefault();
      const targetId = this.getAttribute('href');
      const targetElement = document.querySelector(targetId);

      if (targetElement) {
        window.scrollTo({
          top: targetElement.offsetTop - 80, // Offset for fixed header
          behavior: 'smooth'
        });
      }
    });
  });

  // Sync Tagline Height with ResizeObserver
  const heroContent = document.querySelector('.hero-content');
  const tagline = document.querySelector('.hero-vertical-tagline');

  if (heroContent && tagline) {
    const resizeObserver = new ResizeObserver(entries => {
      for (let entry of entries) {
        // Update height based on heroContent's border box height
        const height = entry.borderBoxSize ? entry.borderBoxSize[0].blockSize : entry.target.offsetHeight;
        tagline.style.height = `${height}px`;
      }
    });

    resizeObserver.observe(heroContent);
  }

  // Auto-scroll Works Grid (Handled by CSS)
  // Reverted.

  console.log('NEW Inc. site loaded.');
});
