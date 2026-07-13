(function () {
  const form = document.getElementById("contactForm");
  if (!form) return;

  const btn = form.querySelector('button[type="submit"]');
  const btnText = btn.textContent;

  form.addEventListener("submit", async (e) => {
    e.preventDefault();

    const name = form.querySelector('[name="name"]');
    const email = form.querySelector('[name="email"]');
    if (!name.value.trim() || !email.value.trim()) {
      alert("Please fill in your name and email address.");
      return;
    }

    btn.disabled = true;
    btn.textContent = "Sending...";

    try {
      const res = await fetch(
        "https://formsubmit.co/ajax/americanpublishingcentralllc@gmail.com",
        {
          method: "POST",
          headers: { Accept: "application/json" },
          body: new FormData(form),
        }
      );
      if (!res.ok) throw new Error("Request failed");

      alert("Thank you! Our team will contact you within 24 hours. ✦");
      form.reset();
    } catch (err) {
      alert(
        "Sorry, something went wrong sending your request. Please email us directly at americanpublishingcentralllc@gmail.com."
      );
    } finally {
      btn.disabled = false;
      btn.textContent = btnText;
    }
  });
})();
