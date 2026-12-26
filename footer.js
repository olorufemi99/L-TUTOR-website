/* L-TUTOR shared NASLOGOS contact footer.
   Injected on public and learning pages; replaces legacy footer markup safely. */
(function () {
  'use strict';

  function buildFooter() {
    const footer = document.createElement('footer');
    footer.className = 'lt-footer';
    footer.setAttribute('aria-label', 'NASLOGOS contact footer');
    footer.innerHTML = `
      <div class="lt-footer-inner">
        <section class="lt-footer-about">
          <div class="lt-footer-brand">
            <img src="images/logo.png" alt="L-TUTOR logo" onerror="this.style.display='none'">
            <div>
              <strong>L-TUTOR</strong>
              <span>Powered by NASLOGOS, LASU</span>
            </div>
          </div>
          <p class="lt-footer-description">
            The digital academic home of the Department of Local Government Administration
            and Development Studies, Lagos State University — supporting learning,
            academic excellence and student development.
          </p>
        </section>

        <section class="lt-footer-contact-section">
          <h3>Contact Us</h3>
          <a class="lt-footer-contact-item" href="mailto:naslogoslasu@gmail.com">
            <span class="lt-footer-icon" aria-hidden="true">
              <svg viewBox="0 0 24 24"><path d="M3 5h18v14H3z"/><path d="m3 6 9 7 9-7"/></svg>
            </span>
            <span>naslogoslasu@gmail.com</span>
          </a>
          <a class="lt-footer-contact-item" href="tel:+2349134665949">
            <span class="lt-footer-icon" aria-hidden="true">
              <svg viewBox="0 0 24 24"><path d="M7 3H4a1 1 0 0 0-1 1c0 9.4 7.6 17 17 17a1 1 0 0 0 1-1v-3l-5-2-2 3a15 15 0 0 1-7-7l3-2-2-5z"/></svg>
            </span>
            <span>09134665949</span>
          </a>
          <div class="lt-footer-contact-item">
            <span class="lt-footer-icon" aria-hidden="true">
              <svg viewBox="0 0 24 24"><path d="M20 10c0 5-8 12-8 12S4 15 4 10a8 8 0 1 1 16 0Z"/><circle cx="12" cy="10" r="2.5"/></svg>
            </span>
            <span>Faculty of Management Sciences, Lagos State University, Ojo, Lagos State, Nigeria.</span>
          </div>
        </section>

        <section class="lt-footer-social-section">
          <h3>Connect With Us</h3>
          <p>Follow NASLOGOS and get in touch with us.</p>
          <div class="lt-footer-socials">
            <a class="lt-footer-social-link" href="https://www.instagram.com/naslogos_lasu/" target="_blank" rel="noopener noreferrer" aria-label="Visit NASLOGOS on Instagram" title="Instagram">
              <svg viewBox="0 0 24 24" aria-hidden="true"><rect x="3" y="3" width="18" height="18" rx="5"/><circle cx="12" cy="12" r="4"/><circle cx="17.5" cy="6.5" r="1" class="lt-footer-icon-fill"/></svg>
            </a>
            <a class="lt-footer-social-link" href="https://wa.me/2349134665949" target="_blank" rel="noopener noreferrer" aria-label="Chat with NASLOGOS on WhatsApp" title="WhatsApp">
              <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M20.5 11.7a8.4 8.4 0 0 1-12.4 7.4L3 20l1-4.8a8.4 8.4 0 1 1 16.5-3.5Z"/><path d="M9 8.5c.3-.6.6-.6.9-.6h.4c.2 0 .4.1.5.4l.8 1.8c.1.2.1.4-.1.6l-.6.7c-.2.2-.2.4 0 .7.5.9 1.2 1.6 2.1 2.1.2.1.4.1.6-.1l.8-.9c.2-.2.4-.2.6-.1l1.7.8c.3.1.4.3.4.5 0 .4-.2 1.2-.7 1.6-.5.5-1.2.7-1.9.6-1.1-.2-2.4-.8-3.8-2-1.2-1.1-2-2.4-2.3-3.4-.3-1 0-1.9.6-2.7Z"/></svg>
            </a>
          </div>
          <span class="lt-footer-handle">@naslogos_lasu</span>
        </section>
      </div>
      <div class="lt-footer-bottom">
        <p>© ${new Date().getFullYear()} L-TUTOR • NASLOGOS, LASU. All Rights Reserved.</p>
      </div>`;
    return footer;
  }

  function installFooter() {
    if (!document.body || document.querySelector('.lt-footer')) return;
    const footer = buildFooter();
    document.querySelectorAll('body > footer').forEach(oldFooter => oldFooter.remove());
    document.body.appendChild(footer);
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', installFooter, { once: true });
  } else {
    installFooter();
  }
})();