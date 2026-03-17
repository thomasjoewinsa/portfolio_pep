// Basic UI interactions
document.getElementById('year').textContent = new Date().getFullYear();
const toggle = document.getElementById('nav-toggle');
const navLinks = document.getElementById('nav-links');
toggle && toggle.addEventListener('click', ()=> {
  if(navLinks.style.display === 'flex') navLinks.style.display = 'none';
  else navLinks.style.display = 'flex';
});

// Simple form success message handler (if using Formspree or similar)
const form = document.getElementById('contact-form');
if(form){
  form.addEventListener('submit', (e) => {
    // allow normal submission to Formspree if action set; optionally show loader.
    // This handler left intentionally simple.
  });
}
