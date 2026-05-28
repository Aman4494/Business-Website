// Website Loaded

console.log("Business Website Loaded");

// Form Validation

const contactForm = document.getElementById("contactForm");

if(contactForm){

    contactForm.addEventListener("submit", function(event){

        event.preventDefault();

        validateForm();

    });

}

// Validation Function

function validateForm(){

    const name = document.getElementById("name").value.trim();

    const email = document.getElementById("email").value.trim();

    const message = document.getElementById("message").value.trim();

    const nameError = document.getElementById("nameError");

    const emailError = document.getElementById("emailError");

    const messageError = document.getElementById("messageError");

    // Clear Errors

    nameError.textContent = "";

    emailError.textContent = "";

    messageError.textContent = "";

    let isValid = true;

    // Name Validation

    if(name === ""){

        nameError.textContent = "Name is required";

        isValid = false;

    }

    // Email Validation

    if(email === ""){

        emailError.textContent = "Email is required";

        isValid = false;

    }
    else if(!email.includes("@")){

        emailError.textContent = "Enter valid email";

        isValid = false;

    }

    // Message Validation

    if(message === ""){

        messageError.textContent = "Message is required";

        isValid = false;

    }

    // Success

    if(isValid){

        alert("Message Sent Successfully!");

        contactForm.reset();

    }

}