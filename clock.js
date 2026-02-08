function clock() {
  const today = new Date();
  let h = today.getHours();
  const m = today.getMinutes();
  const s = today.getSeconds();
  const ampm = h < 12 ? 'AM' : 'PM';
  h = h % 12 || 12;
  const hh = h < 10 ? '0' + h : String(h);
  const mm = m < 10 ? '0' + m : String(m);
  const ss = s < 10 ? '0' + s : String(s);
  document.getElementById('hours').textContent = hh;
  document.getElementById('min').textContent = mm;
  document.getElementById('sec').textContent = ss;
  const dayElem = document.getElementById('day');
  if (dayElem) dayElem.textContent = ampm;
}

clock();
var inter = setInterval(clock, 1000);
