'use strict';

const menuButton = document.querySelector('#menu-toggle');
const header = document.querySelector('.site-header');
const narrowScreen = matchMedia('(max-width: 760px)');

function setMenuOpen(open) {
  menuButton.setAttribute('aria-expanded', String(open));
  menuButton.setAttribute('aria-label', open ? 'Close navigation' : 'Open navigation');
}

function updateMenu() {
  setMenuOpen(false);
  menuButton.hidden = !narrowScreen.matches;
}

menuButton.addEventListener('click', () => {
  setMenuOpen(menuButton.getAttribute('aria-expanded') !== 'true');
});
document.addEventListener('click', event => {
  if (!header.contains(event.target) || event.target.closest('a')) setMenuOpen(false);
});
document.addEventListener('focusin', event => {
  if (!header.contains(event.target)) setMenuOpen(false);
});
document.addEventListener('keydown', event => {
  if (event.key === 'Escape' && menuButton.getAttribute('aria-expanded') === 'true') {
    setMenuOpen(false);
    menuButton.focus();
  }
});
narrowScreen.addEventListener('change', updateMenu);
updateMenu();

// Remember the original card when a visitor moves from a case into an enquiry.
const enquiry = document.querySelector('#enquiry');
const service = document.querySelector('#service');
const statusLine = document.querySelector('#form-status');
const initialStatus = statusLine.textContent;
let returnTo;

function openDialog(dialog, trigger) {
  const current = document.querySelector('dialog[open]');
  if (current) current.close();
  else returnTo = trigger;

  dialog.showModal();
  dialog.querySelector('.dialog-scroll').scrollTop = 0;
}

for (const button of document.querySelectorAll('[data-case]')) {
  button.addEventListener('click', () => {
    openDialog(document.getElementById('case-' + button.dataset.case), button);
  });
}

for (const button of document.querySelectorAll('[data-enquire]')) {
  button.addEventListener('click', () => {
    service.value = button.dataset.service || 'Not sure yet';
    statusLine.textContent = initialStatus;
    openDialog(enquiry, button);
  });
}

for (const dialog of document.querySelectorAll('dialog')) {
  dialog.querySelector('[data-close]').addEventListener('click', () => dialog.close());
  dialog.addEventListener('click', event => {
    if (event.target !== dialog) return;
    const bounds = dialog.getBoundingClientRect();
    if (event.clientX < bounds.left || event.clientX > bounds.right ||
        event.clientY < bounds.top || event.clientY > bounds.bottom) {
      dialog.close();
    }
  });
  dialog.addEventListener('close', () => {
    if (!document.querySelector('dialog[open]')) returnTo?.focus({ preventScroll: true });
  });
}

const form = document.querySelector('#enquiry-form');
const messages = {
  name: 'Please enter your name.',
  email: 'Enter an email address we can reply to.',
  decision: 'Please describe the decision you need help with.'
};
const fields = Object.keys(messages).map(id => document.getElementById(id));

function isInvalid(input) {
  const invalid = !input.value.trim() || !input.validity.valid;
  input.setAttribute('aria-invalid', String(invalid));
  document.getElementById(input.id + '-error').textContent = invalid ? messages[input.id] : '';
  return invalid;
}

for (const input of fields) {
  input.addEventListener('blur', () => {
    if (input.value) isInvalid(input);
  });
  input.addEventListener('input', () => {
    if (input.getAttribute('aria-invalid') === 'true') isInvalid(input);
  });
}

form.addEventListener('submit', event => {
  event.preventDefault();
  const errors = fields.filter(isInvalid);
  if (errors.length) {
    errors[0].focus();
    return;
  }

  const subject = 'PT Advisory — ' + service.value;
  const body = [
    'Name: ' + form.elements.namedItem('name').value.trim(),
    'Work email: ' + form.elements.namedItem('email').value.trim(),
    'How can we help: ' + service.value,
    '',
    form.elements.namedItem('decision').value.trim()
  ].join('\n');
  window.location.href = 'mailto:info@producttrends.io?subject=' + encodeURIComponent(subject) +
    '&body=' + encodeURIComponent(body);
  statusLine.textContent = 'Send the draft in your email app. If it didn’t open, email info@producttrends.io or book a call above.';
});
