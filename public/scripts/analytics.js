// Analytics event tracking for phone, email, and CTA clicks
document.addEventListener('DOMContentLoaded', () => {
  document.querySelectorAll('[data-track="phone_click"]').forEach((el) => {
    el.addEventListener('click', () => {
      if (typeof gtag === 'function') {
        gtag('event', 'phone_click', {
          link_url: el.getAttribute('href') || '',
          link_text: el.textContent?.trim() || '',
        });
      }
    });
  });

  document.querySelectorAll('[data-track="email_click"]').forEach((el) => {
    el.addEventListener('click', () => {
      if (typeof gtag === 'function') {
        gtag('event', 'email_click', {
          link_url: el.getAttribute('href') || '',
        });
      }
    });
  });

  document.querySelectorAll('[data-cta="schedule-tour"]').forEach((el) => {
    el.addEventListener('click', () => {
      if (typeof gtag === 'function') {
        gtag('event', 'tour_request_click', {
          button_location: el.getAttribute('data-location') || 'unknown',
        });
      }
    });
  });

  if (window.location.pathname === '/contact' && typeof gtag === 'function') {
    gtag('event', 'contact_page_view');
  }

  if (window.location.pathname === '/thank-you' && typeof gtag === 'function') {
    gtag('event', 'thank_you_page_view');
  }

  if (window.location.pathname === '/pricing' && typeof gtag === 'function') {
    gtag('event', 'pricing_page_view');
  }
});
