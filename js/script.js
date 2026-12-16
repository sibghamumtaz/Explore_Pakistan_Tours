    // Contact Form Validation (contact.html)
        // Contact Form Validation (contact.html)
    const contactForm = document.getElementById("contactForm");

    if (contactForm) {
        contactForm.addEventListener("submit", function(event) {
            event.preventDefault();

            // Get input elements
            const nameInput = document.getElementById("contactName");
            const emailInput = document.getElementById("contactEmail");
            const messageInput = document.getElementById("contactMessage");

            // Get error & success display elements
            const nameError = document.getElementById("nameError");
            const emailError = document.getElementById("emailError");
            const messageError = document.getElementById("messageError");
            const formSuccess = document.getElementById("formSuccess");

            // Reset previous errors and success alert
            nameError.textContent = "";
            emailError.textContent = "";
            messageError.textContent = "";
            nameInput.classList.remove("is-invalid");
            emailInput.classList.remove("is-invalid");
            messageInput.classList.remove("is-invalid");
            formSuccess.classList.add("d-none");

            let isValid = true;

            // 1. Validate Name (should not be empty)
            const nameValue = nameInput.value.trim();
            if (nameValue === "") {
                nameError.textContent = "Please enter your full name.";
                nameInput.classList.add("is-invalid");
                isValid = false;
            }

            // 2. Validate Email (should be valid)
            const emailValue = emailInput.value.trim();
            const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
            if (emailValue === "") {
                emailError.textContent = "Please enter your email address.";
                emailInput.classList.add("is-invalid");
                isValid = false;
            } else if (!emailPattern.test(emailValue)) {
                emailError.textContent = "Please enter a valid email address (e.g., name@example.com).";
                emailInput.classList.add("is-invalid");
                isValid = false;
            }

            // 3. Validate Message (at least 10 characters)
            const messageValue = messageInput.value.trim();
            if (messageValue.length < 10) {
                messageError.textContent = "Message must contain at least 10 characters.";
                messageInput.classList.add("is-invalid");
                isValid = false;
            }

            // 4. Display success message if all fields are valid
            if (isValid) {
                formSuccess.classList.remove("d-none");
                contactForm.reset();
            }
        });
    }
   

    
    

document.addEventListener("DOMContentLoaded", function() {

    let yearElement = document.getElementById("currentYear");

    if (yearElement) {
        yearElement.textContent = new Date().getFullYear();
    }

});
// Booking price calculator
let destination = document.getElementById("destination");
let travellers = document.getElementById("travellers");
let estimatedPrice = document.getElementById("estimatedPrice");

function calculatePrice() {

    if (destination && travellers && estimatedPrice) {

        let pricePerPerson = Number(destination.value);
        let numberOfTravellers = Number(travellers.value);

        let totalPrice = pricePerPerson * numberOfTravellers;

        estimatedPrice.textContent =
            "PKR " + totalPrice.toLocaleString("en-PK");
    }
}

// Update price when destination changes
if (destination) {
    destination.addEventListener("change", calculatePrice);
}

// Update price when number of travellers changes
if (travellers) {
    travellers.addEventListener("input", calculatePrice);
}
// Booking form submission
let bookingForm = document.getElementById("bookingForm");

if (bookingForm) {

    bookingForm.addEventListener("submit", function(event) {

        event.preventDefault();

        let name = document.getElementById("travellerName").value;
        let destinationName = document.getElementById("destination").selectedOptions[0].text;
        let message = document.getElementById("bookingMessage");

        message.innerHTML =
            "Thank you, " + name + "! Your tour booking request for "
            + destinationName + " has been received.";

        message.style.color = "green";

        bookingForm.reset();

        document.getElementById("estimatedPrice").textContent = "PKR 0";

    });

}