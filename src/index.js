import "./styles.css";
 
 

const email = document.getElementById("email");
const zip = document.getElementById("zip");
const country = document.getElementById("country");
const password = document.getElementById("psw");
const confirmation = document.getElementById("confirmation");
const form = document.getElementById("signup-form");

function setValidation(input, message, isValid) {
  const errorSpan = document.getElementById(input.id + "-error");

  if (isValid) {
    input.classList.remove("invalid");
    input.classList.add("valid");
    errorSpan.textContent = "";
  } else {
    input.classList.remove("valid");
    input.classList.add("invalid");
    errorSpan.textContent = message;
  }
}
// Patterns
const zipPatterns = {
  USA: /^\d{5}(-\d{4})?$/,
  CAN: /^[A-Za-z]\d[A-Za-z] ?\d[A-Za-z]\d$/,
  GBR: /^[A-Za-z]{1,2}\d[A-Za-z\d]? ?\d[A-Za-z]{2}$/
};

const passwordPattern = /^(?=.*\d).{8,}$/;

email.addEventListener("input", () => {
  setValidation(
    email,
    "Please enter a valid email address.",
    email.validity.valid
  );
});
 
zip.addEventListener("input", () => {
  const pattern = zipPatterns[country.value];
  const isValid = pattern.test(zip.value);

  setValidation(
    zip,
    "Invalid postal code format for selected country.",
    isValid
  );
});
 
// password.addEventListener("input", () => {
//   const isValid = passwordPattern.test(password.value);

//   setValidation(
//     password,
//     "Password must be at least 8 characters and contain a number.",
//     isValid
//   );
// });
 
// confirmation.addEventListener("input", () => {
//   const isValid = confirmation.value === password.value;

//   setValidation(
//     confirmation,
//     "Passwords do not match.",
//     isValid
//   );
// });

// Prevent submit if invalid
form.addEventListener("submit", (e) => {
  if (!form.checkValidity() ||
      !zipPatterns[country.value].test(zip.value) ||
      !passwordPattern.test(password.value) ||
      confirmation.value !== password.value) {
    e.preventDefault();
  }
});