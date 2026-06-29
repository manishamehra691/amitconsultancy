const menuToggle = document.querySelector('.menu-toggle');
const navLinks = document.querySelector('.nav-links');
if (menuToggle && navLinks) {
  menuToggle.addEventListener('click', () => {
    const isOpen = navLinks.classList.toggle('open');
    menuToggle.setAttribute('aria-expanded', String(isOpen));
  });
}
document.querySelectorAll('.faq-button').forEach((button) => {
  button.addEventListener('click', () => {
    const item = button.closest('.faq-item');
    const isOpen = item.classList.toggle('open');
    button.setAttribute('aria-expanded', String(isOpen));
  });
});
const enquiryForm = document.querySelector('[data-enquiry-form]');
if (enquiryForm) {
  enquiryForm.addEventListener('submit', (event) => {
    event.preventDefault();
    const data = new FormData(enquiryForm);
    const subject = encodeURIComponent('Commercial kitchen enquiry from ' + (data.get('name') || 'Website visitor'));
    const body = encodeURIComponent([
      'Name: ' + (data.get('name') || ''),
      'Phone: ' + (data.get('phone') || ''),
      'Email: ' + (data.get('email') || ''),
      'Project type: ' + (data.get('project') || ''),
      'City: ' + (data.get('city') || ''),
      '',
      data.get('message') || ''
    ].join('\n'));
    window.location.href = 'mailto:info@amitconsultancy.in?subject=' + subject + '&body=' + body;
  });
}