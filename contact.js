None selected 

Skip to content
Using Gmail with screen readers
1 of 119
(no subject)
Inbox

Shikha Singh
10:13 AM (0 minutes ago)
to me

js code



/* Initialize EmailJS */

emailjs.init({
    publicKey: "QLATY8Q85H2wgKj8X"
});


/* Select Form Elements */

const contactForm = document.getElementById("contactForm");

const submitBtn = document.getElementById("submitBtn");

const status = document.getElementById("status");


/* Form Submit Event */

contactForm.addEventListener("submit", function(event) {

    event.preventDefault();

    status.textContent = "Sending your message...";
    status.style.color = "blue";

    submitBtn.disabled = true;
    submitBtn.textContent = "Sending...";


    /* Send Email */

    emailjs.sendForm(
        "service_c9wjset",
        "template_c5bd0dh",
        contactForm
    )

    .then(function(response) {

        status.textContent =
            "Your message has been sent successfully!";

        status.style.color = "green";

        contactForm.reset();

    })

    .catch(function(error) {

        console.error("Email error:", error);

        status.textContent =
            "Something went wrong. Please try again.";

        status.style.color = "red";

    })

    .finally(function() {

        submitBtn.disabled = false;

        submitBtn.textContent = "Send Message";

    });

});

