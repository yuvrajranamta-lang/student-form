const signupTab = document.getElementById("signupTab");
const signinTab = document.getElementById("signinTab");
const underline = document.getElementById("tabUnderline");
const signupForm = document.getElementById("signupForm");
const signinForm = document.getElementById("signinForm");
const formTitle = document.getElementById("formTitle");
const formSubtitle = document.getElementById("formSubtitle");
const toast = document.getElementById("toast");

function showForm(mode) {
  const isSignup = mode === "signup";

  signupTab.classList.toggle("active", isSignup);
  signinTab.classList.toggle("active", !isSignup);
  signupTab.setAttribute("aria-selected", String(isSignup));
  signinTab.setAttribute("aria-selected", String(!isSignup));
  underline.classList.toggle("move-right", !isSignup);

  signupForm.classList.toggle("active-panel", isSignup);
  signinForm.classList.toggle("active-panel", !isSignup);

  formTitle.textContent = isSignup ? "Create Account" : "Welcome Back";
  formSubtitle.textContent = isSignup
    ? "Join us — it only takes a minute."
    : "Sign in to continue to your account.";

  clearMessages();
}

function clearMessages() {
  document.querySelectorAll(".form-message").forEach((message) => {
    message.textContent = "";
    message.classList.remove("success");
  });
}

signupTab.addEventListener("click", () => showForm("signup"));
signinTab.addEventListener("click", () => showForm("signin"));
document.getElementById("inlineSignin").addEventListener("click", () => showForm("signin"));
document.getElementById("inlineSignup").addEventListener("click", () => showForm("signup"));

document.querySelectorAll(".password-toggle").forEach((button) => {
  button.addEventListener("click", () => {
    const input = document.getElementById(button.dataset.target);
    const showing = input.type === "text";
    input.type = showing ? "password" : "text";
    button.innerHTML = showing
      ? '<i class="fa-regular fa-eye"></i>'
      : '<i class="fa-regular fa-eye-slash"></i>';
    button.setAttribute("aria-label", showing ? "Show password" : "Hide password");
  });
});

function showToast(message) {
  toast.textContent = message;
  toast.classList.add("show");
  window.setTimeout(() => toast.classList.remove("show"), 3200);
}

signupForm.addEventListener("submit", (event) => {
  event.preventDefault();
  const name = document.getElementById("fullName").value.trim();
  const email = document.getElementById("signupEmail").value.trim();
  const city = document.getElementById("city").value.trim();
  const gender = document.getElementById("gender").value;
  const password = document.getElementById("signupPassword").value;
  const confirmPassword = document.getElementById("confirmPassword").value;
  const message = document.getElementById("signupMessage");

  message.classList.remove("success");
  if (!name || !email || !city || !gender || !password || !confirmPassword) {
    message.textContent = "Please complete every field.";
    return;
  }
  if (password.length < 8 || !/[0-9]/.test(password) || !/[^A-Za-z0-9]/.test(password)) {
    message.textContent = "Password must be 8+ characters and include a number and a symbol.";
    return;
  }
  if (password !== confirmPassword) {
    message.textContent = "Your passwords do not match. Please try again.";
    document.getElementById("confirmPassword").focus();
    return;
  }

  message.textContent = "Your details passed the front-end checks.";
  message.classList.add("success");
  showToast("Registration form completed. Connect a backend to create the account.");
});

signinForm.addEventListener("submit", (event) => {
  event.preventDefault();
  const email = document.getElementById("signinEmail").value.trim();
  const password = document.getElementById("signinPassword").value;
  const message = document.getElementById("signinMessage");
  message.classList.remove("success");

  if (!email || !password) {
    message.textContent = "Please enter your email and password.";
    return;
  }
  message.textContent = "Sign-in form is ready. Authentication needs a backend.";
  message.classList.add("success");
  showToast("Demo only — connect a secure authentication service to sign in.");
});

document.getElementById("forgotPassword").addEventListener("click", () => {
  showToast("Password reset needs an email service and backend.");
});
