// Toggle show/hide message when button is clicked
document.getElementById('messageBtn').addEventListener('click', () => {
  const message = document.getElementById('message');
  message.classList.toggle('hidden');
});

// Toggle dark mode on body
document.getElementById('toggleThemeBtn').addEventListener('click', () => {
  document.body.classList.toggle('dark-mode');
});

// FAQ collapse/expand toggle
document.querySelectorAll('.faq-question').forEach(button => {
  button.addEventListener('click', () => {
    const answer = button.nextElementSibling;
    answer.classList.toggle('hidden');
  });
});

// Form validation logic
const form = document.getElementById('signupForm');
const nameInput = document.getElementById('name');
const emailInput = document.getElementById('email');
const passwordInput = document.getElementById('password');

const nameError = document.getElementById('nameError');
const emailError = document.getElementById('emailError');
const passwordError = document.getElementById('passwordError');
const formSuccess = document.getElementById('formSuccess');

function isValidEmail(email) {
  // Simple email regex for validation
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
}

form.addEventListener('submit', (e) => {
  e.preventDefault();

  // Clear previous errors
  nameError.textContent = '';
  emailError.textContent = '';
  passwordError.textContent = '';
  formSuccess.classList.add('hidden');

  let valid = true;

  // Validate name
  if (nameInput.value.trim() === '') {
    nameError.textContent = 'Name is required.';
    valid = false;
  } else if (nameInput.value.trim().length < 2) {
    nameError.textContent = 'Name must be at least 2 characters.';
    valid = false;
  }

  // Validate email
  if (emailInput.value.trim() === '') {
    emailError.textContent = 'Email is required.';
    valid = false;
  } else if (!isValidEmail(emailInput.value.trim())) {
    emailError.textContent = 'Please enter a valid email address.';
    valid = false;
  }

  // Validate password
  if (passwordInput.value === '') {
    passwordError.textContent = 'Password is required.';
    valid = false;
  } else if (passwordInput.value.length < 6) {
    passwordError.textContent = 'Password must be at least 6 characters.';
    valid = false;
  }

  if (valid) {
    formSuccess.classList.remove('hidden');
    form.reset();
  }
});
