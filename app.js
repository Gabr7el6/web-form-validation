const form = document.getElementById("signupForm");

const nameInput = document.getElementById("name");
const emailInput = document.getElementById("email");
const passwordInput = document.getElementById("password");
const confirmInput = document.getElementById("confirm");

const nameError = document.getElementById("nameError");
const emailError = document.getElementById("emailError");
const passwordError = document.getElementById("passwordError");
const confirmError = document.getElementById("confirmError");
const successMsg = document.getElementById("successMsg");

function setError(el, msg) {
  el.textContent = msg;
}

function clearMessages() {
  setError(nameError, "");
  setError(emailError, "");
  setError(passwordError, "");
  setError(confirmError, "");
  successMsg.textContent = "";
}

function isValidEmail(email) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
}

form.addEventListener("submit", (e) => {
  e.preventDefault();
  clearMessages();

  const name = nameInput.value.trim();
  const email = emailInput.value.trim();
  const pass = passwordInput.value;
  const conf = confirmInput.value;

  let ok = true;

  if (name.length < 2) {
    setError(nameError, "Please enter your full name.");
    ok = false;
  }

  if (!isValidEmail(email)) {
    setError(emailError, "Please enter a valid email address.");
    ok = false;
  }

  if (pass.length < 8) {
    setError(passwordError, "Password must be at least 8 characters.");
    ok = false;
  }

  if (conf !== pass) {
    setError(confirmError, "Passwords do not match.");
    ok = false;
  }

  if (ok) {
    successMsg.textContent = "✅ Account created successfully!";
    form.reset();
  }
});

