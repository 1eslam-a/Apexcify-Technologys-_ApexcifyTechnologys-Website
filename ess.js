const cards = document.querySelectorAll('.card');
    const lightbox = document.getElementById('lightbox');
    const lightboxText = document.getElementById('lightbox-text');
    let currentIndex = 0;

    cards.forEach((card, index) => {
      card.addEventListener('click', () => {
        currentIndex = index;
        showLightbox(card.textContent);
      });
    });

    function showLightbox(content) {
      lightbox.style.display = 'flex';
      lightboxText.textContent = content;
    }

    function closeLightbox() {
      lightbox.style.display = 'none';
    }

    function nextItem() {
      currentIndex = (currentIndex + 1) % cards.length;
      lightboxText.textContent = cards[currentIndex].textContent;
    }

    function prevItem() {
      currentIndex = (currentIndex - 1 + cards.length) % cards.length;
      lightboxText.textContent = cards[currentIndex].textContent;
    }

    function filterProjects(category) {
      cards.forEach(card => {
        if (category === 'all' || card.dataset.category === category) {
          card.style.display = 'block';
          card.style.animation = 'fadeUp 0.6s';
        } else {
          card.style.display = 'none';
        }
      });
    }

    document.addEventListener('keydown', (e) => {
      if (lightbox.style.display === 'flex') {
        if (e.key === 'ArrowRight') nextItem();
        if (e.key === 'ArrowLeft') prevItem();
        if (e.key === 'Escape') closeLightbox();
      }
    });