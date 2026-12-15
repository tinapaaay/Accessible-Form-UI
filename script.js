// Makes the sign-up form respond to what the visitor types.
// Nothing is sent anywhere: this is a front-end study with no account service.

const form = document.querySelector("form");
const fields = {
  name: document.getElementById("full-name"),
  email: document.getElementById("email"),
  password: document.getElementById("password"),
  confirm: document.getElementById("confirm-password"),
};
const errors = {
  name: document.getElementById("name-error"),
  email: document.getElementById("email-error"),
  password: document.getElementById("password-error"),
  confirm: document.getElementById("confirm-password-error"),
};
const rules = {
  length: document.getElementById("rule-length"),
  upper: document.getElementById("rule-upper"),
  number: document.getElementById("rule-number"),
  match: document.getElementById("rule-match"),
};
const progressBar = document.querySelector(".progress-bar");
const progressFill = progressBar.querySelector("span");
const progressText = document.querySelector(".progress-label strong");
const status = document.querySelector(".form-status");
const touched = new Set();

function passwordChecks() {
  const value = fields.password.value;
  return {
    length: value.length >= 8,
    upper: /[A-Z]/.test(value),
    number: /[0-9]/.test(value),
    match: value !== "" && value === fields.confirm.value,
  };
}

function messageFor(key) {
  const value = fields[key].value.trim();
  const checks = passwordChecks();
  if (key === "name") {
    return value ? "" : "Please enter your full name.";
  }
  if (key === "email") {
    if (!value) return "Please enter your email address.";
    return fields.email.validity.typeMismatch
      ? "Please enter an email address like name@example.com."
      : "";
  }
  if (key === "password") {
    if (!fields.password.value) return "Please create a password.";
    if (!checks.length) return "Use at least 8 characters.";
    if (!checks.upper) return "Add at least one uppercase letter.";
    if (!checks.number) return "Add at least one number.";
    return "";
  }
  if (!fields.confirm.value) return "Please confirm your password.";
  return checks.match ? "" : "Passwords do not match.";
}

function showError(key) {
  const message = messageFor(key);
  errors[key].textContent = message;
  fields[key].setAttribute("aria-invalid", message ? "true" : "false");
  return message === "";
}

function update() {
  const checks = passwordChecks();
  Object.entries(rules).forEach(([key, item]) => {
    item.classList.toggle("complete", checks[key]);
  });

  const done = Object.keys(fields).filter((key) => messageFor(key) === "").length;
  const percent = Math.round((done / Object.keys(fields).length) * 100);
  progressFill.style.width = `${percent}%`;
  progressText.textContent = `${percent}%`;
  progressBar.setAttribute("aria-valuenow", String(percent));

  touched.forEach(showError);
  status.textContent = "";
}

Object.keys(fields).forEach((key) => {
  fields[key].addEventListener("input", update);
  fields[key].addEventListener("blur", () => {
    if (fields[key].value) touched.add(key);
    update();
  });
});

document.querySelectorAll(".toggle-password").forEach((button) => {
  const input = button.parentElement.querySelector("input");
  const label = button.getAttribute("aria-label");
  button.addEventListener("click", () => {
    const show = input.type === "password";
    input.type = show ? "text" : "password";
    button.textContent = show ? "Hide" : "Show";
    button.setAttribute("aria-pressed", String(show));
    button.setAttribute("aria-label", label.replace(show ? "Show" : "Hide", show ? "Hide" : "Show"));
  });
});

form.noValidate = true;
form.addEventListener("submit", (event) => {
  event.preventDefault();
  Object.keys(fields).forEach((key) => touched.add(key));
  update();
  const firstInvalid = Object.keys(fields).find((key) => !showError(key));
  if (firstInvalid) {
    fields[firstInvalid].focus();
    return;
  }
  status.textContent = "All set. This is a practice form, so no account was created.";
});

update();
