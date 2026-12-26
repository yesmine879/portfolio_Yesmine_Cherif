const contactForm = document.querySelector("#contact-form");
const formStatus = document.querySelector("#form-status");
const isFrenchPage = document.documentElement.lang === "fr";

if (contactForm) {
  const submitButton = contactForm.querySelector('button[type="submit"]');

  contactForm.addEventListener("submit", async (event) => {
    event.preventDefault();

    if (!contactForm.reportValidity() || submitButton.disabled) {
      return;
    }

    const formData = new FormData(contactForm);
    const senderName = String(formData.get("name") || "").trim();
    const senderEmail = String(formData.get("email") || "").trim();
    const subject = String(formData.get("subject") || "").trim();
    const message = String(formData.get("message") || "").trim();

    submitButton.disabled = true;
    contactForm.setAttribute("aria-busy", "true");
    formStatus.textContent = isFrenchPage
      ? "Envoi de votre message en cours…"
      : "Sending your message…";

    try {
      const response = await fetch(contactForm.action, {
        method: "POST",
        headers: {
          Accept: "application/json",
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          name: senderName,
          email: senderEmail,
          _replyto: senderEmail,
          subject,
          _subject: subject,
          message,
        }),
      });

      if (!response.ok) {
        throw new Error(`Formspree returned ${response.status}`);
      }

      contactForm.reset();
      formStatus.textContent = isFrenchPage
        ? "Message envoyé avec succès. Merci pour votre message."
        : "Message sent successfully. Thank you for getting in touch.";
    } catch (error) {
      console.error("Contact form submission failed:", error);
      formStatus.textContent = isFrenchPage
        ? "L’envoi a échoué. Réessayez ou contactez-moi directement à l’adresse indiquée sur cette page."
        : "The message could not be sent. Please try again or contact me using the email shown on this page.";
    } finally {
      submitButton.disabled = false;
      contactForm.removeAttribute("aria-busy");
    }
  });
}
