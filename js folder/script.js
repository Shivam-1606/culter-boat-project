/* navbar menu */

const menuToggle = document.getElementById("menu-toogle");
const navLinks = document.querySelector(".nav-links");

if(menuToggle && navLinks) {
  menuToggle.addEventListener("click", () => {
    navLinks.classList.toggle("active");
  });
}

/* form button */

const contactForm = document.querySelector(".contact-form");
const successMessage = document.querySelector(".success-message");
const submitBtn = document.querySelector(".submit-btn");
const btnText = document.querySelector(".btn-text");

if(contactForm && successMessage && submitBtn && btnText) {
    contactForm.addEventListener("submit", async (event) => {
        event.preventDefault();

        submitBtn.disabled = true;
        btnText.textContent = "Sending...";

        try {
          await emailjs.sendForm("service_bqxwgl7", "template_xvnuoym", contactForm);

          successMessage.textContent =
            "Your message has been submitted successfully!";

        successMessage.classList.add("show");
        contactForm.reset();
 
        } catch (error) {
          successMessage.textContent = "Failed to send message, Please try again.";

          successMessage.classList.add("show");
          console.log("EmailJS Error:", error);
        }

        finally {
          submitBtn.siabled = false;
          btnText.textContent = "Send Message";
        }

        
    });

}


