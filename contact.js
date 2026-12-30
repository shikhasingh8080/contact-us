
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


    /* Collect Form Data */

    const templateParams = {

        from_name: document.getElementById("name").value.trim(),

        from_email: document.getElementById("email").value.trim(),

        phone: document.getElementById("phone").value.trim(),

        subject: document.getElementById("subject").value.trim(),

        message: document.getElementById("message").value.trim()

    };


    /* Debug: Check Form Data */

    console.log("Form Data:", templateParams);


    /* Send Email */

    emailjs.send(
        "service_c9wjset",
        "template_avfiky2",
        templateParams
    )

    .then(function(response) {

        console.log("Email sent successfully:", response);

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
