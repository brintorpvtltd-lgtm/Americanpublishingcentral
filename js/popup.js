// Quote request popup — opens on any "#contact" CTA click instead of scrolling
(function () {
  function buildModal() {
    const overlay = document.createElement("div");
    overlay.className = "quote-overlay";
    overlay.id = "quoteOverlay";
    overlay.innerHTML = `
      <div class="quote-modal form-card" role="dialog" aria-modal="true" aria-labelledby="quoteModalTitle">
        <button type="button" class="quote-modal-close" aria-label="Close">
          <i class="fa-solid fa-xmark"></i>
        </button>
        <h3 id="quoteModalTitle">Request a Free Quote</h3>
        <p>Fill out the form and our team will reach out within 24 hours.</p>
        <div class="f-row">
          <input type="text" placeholder="Full Name *" />
          <input type="email" placeholder="Email Address *" />
        </div>
        <div class="f-row">
          <input type="tel" placeholder="Phone Number" />
          <select>
            <option>Select a Service</option>
            <option>Ghostwriting</option>
            <option>Book Editing</option>
            <option>Book Publishing</option>
            <option>Book Marketing</option>
            <option>Cover Design</option>
            <option>Audiobook Production</option>
          </select>
        </div>
        <textarea placeholder="Tell us about your book idea..."></textarea>
        <button type="button" class="btn btn-gold quote-modal-submit">Send My Request →</button>
        <p class="form-note">
          <i class="fa-solid fa-lock"></i> We take your privacy seriously. Your idea stays yours.
        </p>
      </div>`;
    document.body.appendChild(overlay);
    return overlay;
  }

  document.addEventListener("DOMContentLoaded", function () {
    const overlay = buildModal();
    const modal = overlay.querySelector(".quote-modal");
    const closeBtn = overlay.querySelector(".quote-modal-close");
    const submitBtn = overlay.querySelector(".quote-modal-submit");

    function openModal(e) {
      if (e) e.preventDefault();
      overlay.classList.add("open");
      document.body.classList.add("quote-modal-open");
    }
    function closeModal() {
      overlay.classList.remove("open");
      document.body.classList.remove("quote-modal-open");
    }

    document.querySelectorAll('a[href="#contact"]').forEach((link) => {
      link.addEventListener("click", openModal);
    });

    closeBtn.addEventListener("click", closeModal);
    overlay.addEventListener("click", (e) => {
      if (e.target === overlay) closeModal();
    });
    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape" && overlay.classList.contains("open")) closeModal();
    });
    submitBtn.addEventListener("click", () => {
      alert("Thank you! Our team will contact you within 24 hours. ✦");
      closeModal();
    });
  });
})();
