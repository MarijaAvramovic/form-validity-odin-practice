import "./styles.css"

const form = document.getElementById("signupForm");

const email = document.getElementById("email");
const country = document.getElementById("country");
const postal = document.getElementById("postal");
const password = document.getElementById("password");
const confirmPassword = document.getElementById("confirmPassword");
const successMessage = document.getElementById("successMessage");

// Utility function
function showError(input, message) {
  const errorDisplay = input.nextElementSibling;
  errorDisplay.textContent = message;
  input.classList.add("invalid");
  input.classList.remove("valid");
}

function showSuccess(input) {
  const errorDisplay = input.nextElementSibling;
  errorDisplay.textContent = "";
  input.classList.remove("invalid");
  input.classList.add("valid");
}

// Validation Functions
function validateEmail() {
  const value = email.value.trim();
  const emailPattern = /^[^ ]+@[^ ]+\.[a-z]{2,3}$/;

  if (value === "") {
    showError(email, "Email is required");
    return false;
  } else if (!emailPattern.test(value)) {
    showError(email, "Enter a valid email address");
    return false;
  } else {
    showSuccess(email);
    return true;
  }
}

function validateCountry() {
  const value = country.value.trim();

  if (value === "") {
    showError(country, "Country is required");
    return false;
  } else {
    showSuccess(country);
    return true;
  }
}

function validatePostal() {
  const value = postal.value.trim();
  const postalPattern = /^[0-9]{5}$/; // Simple 5-digit example

  if (value === "") {
    showError(postal, "Postal code is required");
    return false;
  } else if (!postalPattern.test(value)) {
    showError(postal, "Postal code must be 5 digits");
    return false;
  } else {
    showSuccess(postal);
    return true;
  }
}

function validatePassword() {
  const value = password.value.trim();

  if (value === "") {
    showError(password, "Password is required");
    return false;
  } else if (value.length < 8) {
    showError(password, "Password must be at least 8 characters");
    return false;
  } else {
    showSuccess(password);
    return true;
  }
}

function validateConfirmPassword() {
  const value = confirmPassword.value.trim();

  if (value === "") {
    showError(confirmPassword, "Please confirm your password");
    return false;
  } else if (value !== password.value.trim()) {
    showError(confirmPassword, "Passwords do not match");
    return false;
  } else {
    showSuccess(confirmPassword);
    return true;
  }
}

// Live Validation (as you type)
email.addEventListener("input", validateEmail);
country.addEventListener("input", validateCountry);
postal.addEventListener("input", validatePostal);
password.addEventListener("input", validatePassword);
confirmPassword.addEventListener("input", validateConfirmPassword);

// Validate on blur
email.addEventListener("blur", validateEmail);
country.addEventListener("blur", validateCountry);
postal.addEventListener("blur", validatePostal);
password.addEventListener("blur", validatePassword);
confirmPassword.addEventListener("blur", validateConfirmPassword);

// On submit
form.addEventListener("submit", function (e) {
  e.preventDefault();

  successMessage.textContent = "";

  const isValid =
    validateEmail() &&
    validateCountry() &&
    validatePostal() &&
    validatePassword() &&
    validateConfirmPassword();

  if (isValid) {
    successMessage.textContent = "✋ High five! Form successfully submitted!";
  } else {
    successMessage.textContent = "Please fix errors before submitting.";
  }
});