// The logic from script.js and the departments page
const messages = {
  appointmentForm: ['statusMessage', 'Appointment request received! Reference ID: '],
  signupForm: ['signupMessage', 'Account details collected successfully! Your User ID is: '],
  loginForm: ['loginMessage', 'Login form submitted successfully! Request ID: '],
};

export function handleSubmit(event) {
  event.preventDefault();
  const form = event.currentTarget;
  if (!messages[form.id]) return; // no backend connected for this form

  const [boxId, text] = messages[form.id];
  const box = document.getElementById(boxId);
  const data = new FormData(form);
  box.hidden = false;

  if (form.id === 'signupForm' && data.get('password') !== data.get('confirm-password')) {
    box.textContent = 'Passwords do not match.';
    return;
  }
  box.textContent = text + crypto.randomUUID();
  form.reset();
}

export function filterDepartments(event) {
  const search = event.currentTarget.value.toLowerCase().trim();
  let visible = 0;
  document.querySelectorAll('.department-card').forEach((card) => {
    const text = ['h3', 'p'].map((tag) => card.querySelector(tag).textContent.toLowerCase());
    const match = text.some((t) => t.includes(search));
    card.style.display = match ? '' : 'none';
    if (match) visible++;
  });
  document.getElementById('noResults').style.display = visible === 0 ? 'block' : 'none';
}
