// Bakery & Pastries - main script

// 1. Mobile navigation toggle
var toggle = document.getElementById('nav-toggle');
var links = document.getElementById('nav-links');
if (toggle && links) {
  toggle.addEventListener('click', function () {
    var open = links.classList.toggle('open');
    toggle.setAttribute('aria-expanded', open ? 'true' : 'false');
  });
}

// 2. Contact form validation
var form = document.getElementById('contact-form');
var statusBox = document.getElementById('form-status');
if (form && statusBox) {
  form.addEventListener('submit', function (event) {
    event.preventDefault();
    var name = document.getElementById('name').value.trim();
    var email = document.getElementById('email').value.trim();
    var subject = document.getElementById('subject').value.trim();
    var message = document.getElementById('message').value.trim();
    var emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    statusBox.className = 'status-error';
    if (!name || !email || !subject || !message) {
      statusBox.textContent = 'Please fill in all fields.';
    } else if (!emailPattern.test(email)) {
      statusBox.textContent = 'Please enter a valid email address.';
    } else {
      statusBox.className = '';
      statusBox.textContent = 'Thank you, ' + name + '! Your message has been received.';
      form.reset();
    }
  });
}
