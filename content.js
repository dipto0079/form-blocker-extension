document.addEventListener('submit', function (e) {
  const form = e.target;
  const inputs = form.querySelectorAll('input, textarea, select');
  const formData = [];

  inputs.forEach(input => {
    const name = input.name || input.id || '[unnamed]';
    let value = input.value;
    if (input.type === 'password') value = '******'; // hide passwords
    formData.push(`${name}: ${value}`);
  });

  const confirmText =
    "🧾 Please review your form data before submitting:\n\n" +
    formData.join('\n') +
    "\n\nDo you want to submit this form?";

  const ok = confirm(confirmText);
  if (!ok) {
    e.preventDefault();
    e.stopPropagation();
    alert("❌ Form submission cancelled.");
  }
}, true);
