
const registerForm = document.getElementById("registerForm");
const registerMessage = document.getElementById("registerMessage");

// Show and hide password
document.querySelectorAll(".toggle-password").forEach(button => {

    button.addEventListener("click", function() {

        const targetId = this.dataset.target;
        const passwordInput = document.getElementById(targetId);

        if (passwordInput.type === "password") {
            passwordInput.type = "text";
            this.textContent = "Hide";
        } else {
            passwordInput.type = "password";
            this.textContent = "Show";
        }

    });

});

// Registration form validation
registerForm.addEventListener("submit", function(event) {

    event.preventDefault();

    const fullName = document.getElementById("fullName").value.trim();
    const email = document.getElementById("email").value.trim();
    const phone = document.getElementById("phone").value.trim();
    const password = document.getElementById("password").value;
    const confirmPassword = document.getElementById("confirmPassword").value;

    registerMessage.className = "register-message";
    registerMessage.textContent = "";

    if (fullName.length < 3) {
        showMessage("Please enter a valid full name.", "error");
        return;
    }

    if (!/^[0-9]{10}$/.test(phone)) {
        showMessage("Phone number must contain exactly 10 digits.", "error");
        return;
    }

    if (password.length < 8) {
        showMessage("Password must contain at least 8 characters.", "error");
        return;
    }

    if (password !== confirmPassword) {
        showMessage("Passwords do not match.", "error");
        return;
    }

    showMessage(
        "Form validation successful! Database registration will be added later.",
        "success"
    );

    console.log({
        fullName,
        email,
        phone
    });

});

function showMessage(message, type) {
    registerMessage.textContent = message;
    registerMessage.classList.add(type);
}
