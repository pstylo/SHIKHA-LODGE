/*
  ============================================================
  SCRIPT.JS — All the interactive behaviour for See You Lodge
  ============================================================

  Welcome! This file contains JavaScript — the language that
  makes web pages INTERACTIVE. HTML is the structure, CSS is
  the appearance, and JavaScript is the behaviour.

  JavaScript runs in the browser and can:
    - Read and change HTML elements on the page
    - React to user actions (clicks, scrolls, key presses)
    - Show or hide things, animate, calculate, and more

  Comments in JavaScript use // for one line, or
  /* ... * / for multiple lines (like this block).
*/


/* ── Set the current year in the footer ──────────────────────────────────────

  document.getElementById('year') finds the HTML element with id="year".
  Think of IDs like name tags — each element can have a unique one.

  new Date() creates a "Date object" — a built-in JS tool that knows
  the current date and time.

  .getFullYear() asks that date object for the 4-digit year (e.g. 2025).

  .textContent = ... sets the text inside the element to that year,
  so the footer always shows the correct year automatically.
*/
document.getElementById('year').textContent = new Date().getFullYear();


/* ── Make the navigation bar add a shadow when you scroll ────────────────────

  const = "constant" — a variable whose value won't be reassigned.
  We grab the navbar element and store it in a variable so we can
  reuse it without searching for it again.

  window.addEventListener('scroll', ...) means: "when the page scrolls,
  run this function". An "event listener" watches for something to happen.

  window.scrollY is how many pixels the page has been scrolled down.

  classList.toggle('scrolled', condition) adds the class 'scrolled'
  if the condition is true, and removes it if the condition is false.

  In style.css, nav.scrolled has a box-shadow — so this makes the shadow
  appear after the user scrolls down 40 pixels.
*/
const navbar = document.getElementById('navbar');

window.addEventListener('scroll', () => {
  navbar.classList.toggle('scrolled', window.scrollY > 40);
});


/* ── Hamburger menu — open and close the mobile menu ────────────────────────

  On small screens, the nav links are hidden and a hamburger icon appears.
  When clicked, we toggle a CSS class called 'open' on the mobile menu,
  which makes it appear (see .mobile-menu.open in style.css).

  We also listen for keyboard events so keyboard users can open the menu
  by pressing Enter or Space — this is important for accessibility!
*/
const hamburger = document.getElementById('hamburger');
const mobileMenu = document.getElementById('mobile-menu');

// When the hamburger icon is clicked, toggle the 'open' class
hamburger.addEventListener('click', () => {
  mobileMenu.classList.toggle('open');
});

// Same behaviour when using keyboard (Enter key or Space bar)
hamburger.addEventListener('keydown', e => {
  if (e.key === 'Enter' || e.key === ' ') {
    mobileMenu.classList.toggle('open');
  }
});

// closeMenu is called by each mobile menu link (onclick="closeMenu()")
// when you tap a link, the menu hides itself
function closeMenu() {
  mobileMenu.classList.remove('open');
}

// If you click anywhere OUTSIDE the hamburger or menu, close the menu.
// e.target is whatever element the user clicked on.
// .contains() checks if the hamburger or menu "contains" the clicked element.
document.addEventListener('click', e => {
  if (!hamburger.contains(e.target) && !mobileMenu.contains(e.target)) {
    mobileMenu.classList.remove('open');
  }
});


/* ── Generate random stars in the hero section ───────────────────────────────

  Instead of hand-writing 80 star <div> elements in the HTML,
  we create them with JavaScript. This is much faster to write
  and easy to adjust (just change the number 80).

  A "for loop" repeats the code inside {} a set number of times.
  Here it runs 80 times (i goes from 0 to 79).

  document.createElement('div') creates a new <div> element.
  It doesn't appear on the page yet — we have to "append" it.

  Math.random() gives a random decimal between 0 and 1 (e.g. 0.73).
  Multiplied by 100, it gives a random percentage for positioning.

  element.style.xxx = '...' sets an inline CSS style on the element.

  starsEl.appendChild(s) adds the star <div> inside the #stars container,
  making it appear on the page.
*/
const starsEl = document.getElementById('stars');

for (let i = 0; i < 80; i++) {
  const s = document.createElement('div');  // create a new <div>
  s.className = 'star';                     // give it the 'star' CSS class

  // Random position across the top 55% of the hero
  s.style.left = Math.random() * 100 + '%';
  s.style.top  = Math.random() * 55 + '%';

  // Random size between 1px and 3px
  s.style.width  = (Math.random() * 2 + 1) + 'px';
  s.style.height = s.style.width;  // square = same width and height

  // Random animation delay and duration so stars don't all twinkle together
  s.style.animationDelay    = (Math.random() * 3) + 's';
  s.style.animationDuration = (2 + Math.random() * 3) + 's';

  starsEl.appendChild(s);  // add the star to the page
}


/* ── Handle the contact form submission ──────────────────────────────────────

  When the form is submitted, instead of sending data to a server
  (which this site doesn't have yet), we:
    1. Prevent the default browser behaviour (which would reload the page)
    2. Hide the form
    3. Show a "Thank you!" success message

  e.preventDefault() stops the browser from doing its default action.
  e.target is the form element that was submitted.
  style.display = 'none' makes an element invisible (and removes its space).
  style.display = 'block' makes it visible again.
*/
function handleSubmit(e) {
  e.preventDefault();   // stop the page from reloading

  // Show the success message (it's hidden by default in the HTML)
  document.getElementById('form-success').style.display = 'block';

  // Hide the form itself
  e.target.style.display = 'none';
}


/* ── Fade-in animation for cards when they scroll into view ──────────────────

  IntersectionObserver is a modern browser tool that watches whether
  elements are visible in the viewport (the part of the page you can see).

  When an element becomes visible (entry.isIntersecting is true),
  we remove the "invisible, shifted down" starting state and let
  the CSS transition animate it smoothly into place.

  threshold: 0.1 means "trigger when at least 10% of the element is visible".

  We first set all cards to be invisible and shifted down 24px.
  Then as you scroll, each card fades in and slides up into place.
  The transition in the style.css handles the smooth animation.
*/
const observer = new IntersectionObserver(entries => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      // Make the card visible and in its natural position
      entry.target.style.opacity = '1';
      entry.target.style.transform = 'translateY(0)';
    }
  });
}, { threshold: 0.1 });

// Select all cards we want to animate, then set up their starting state
// and start watching each one with our observer
document.querySelectorAll('.card, .fact-card, .testimonial-card, .float-card').forEach(el => {
  el.style.opacity   = '0';              // start invisible
  el.style.transform = 'translateY(24px)';  // start shifted 24px downward
  el.style.transition = 'opacity .55s ease, transform .55s ease';  // smooth animation
  observer.observe(el);  // start watching this element
});
