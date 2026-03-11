const $ = id => document.getElementById(id);

$('fullName').addEventListener('input', e => {
  $('charCount').textContent = `${e.target.value.length}/30 characters used`;
});

$('showPass').addEventListener('change', e => {
  $('password').type = e.target.checked ? 'text' : 'password';
});

function validate() {
  let valid = true;
  const r = $('rollNumber').value, n = $('fullName').value, d = $('dob').value, e = $('email').value, p = $('password').value;

  $('rollErr').textContent = '';
  $('nameErr').textContent = '';
  $('dobErr').textContent = '';
  $('emailErr').textContent = '';
  $('passErr').textContent = '';

  if (!/^\d{3}[A-Za-z]{2}\d{4}$/.test(r)) { $('rollErr').textContent = 'Format: 123CS0006'; valid = false; }

  if (!/^[a-zA-Z\s]+$/.test(n) || n.length > 30) { $('nameErr').textContent = 'Only letters/spaces, max 30 chars'; valid = false; }

  if (d) {
    const age = (new Date() - new Date(d)) / (365.25 * 24 * 60 * 60 * 1000);
    if (age < 17 || age > 25) { $('dobErr').textContent = 'Age must be between 17 and 25'; valid = false; }
  } else { $('dobErr').textContent = 'Required'; valid = false; }

  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(e)) { $('emailErr').textContent = 'Enter a valid email'; valid = false; }

  if (!p) { $('passErr').textContent = 'Required'; valid = false; }

  return valid;
}

['rollNumber','fullName','dob','email','password'].forEach(id => {
  $(id).addEventListener('blur', validate);
});

$('regForm').addEventListener('submit', async e => {
  e.preventDefault();
  if (!validate()) return;
  const res = await fetch('/api/register', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({
      rollNumber: $('rollNumber').value,
      fullName: $('fullName').value,
      dob: $('dob').value,
      email: $('email').value,
      password: $('password').value
    })
  });
  const data = await res.json();
  $('msg').textContent = res.ok ? 'Registered successfully!' : data.error;
  $('msg').style.color = res.ok ? '#4caf50' : 'red';
  if (res.ok) $('regForm').reset();
});

$('viewBtn').addEventListener('click', async () => {
  const res = await fetch('/api/students');
  const students = await res.json();
  if (!students.length) { $('tableContainer').innerHTML = '<p>No students found</p>'; return; }
  let html = '<table><tr><th>Roll No</th><th>Name</th><th>DOB</th><th>Email</th></tr>';
  students.forEach(s => {
    html += `<tr><td>${s.rollNumber}</td><td>${s.fullName}</td><td>${s.dob}</td><td>${s.email}</td></tr>`;
  });
  html += '</table>';
  $('tableContainer').innerHTML = html;
});
