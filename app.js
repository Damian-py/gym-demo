const $ = id => document.getElementById(id);
const sizes = [25, 20, 15, 10, 5], MAX = 6;
let plates = [25, 15, 10];
const lines = [
  [20, 'Len os. Takto tu začína každý.'],
  [50, 'Pekný začiatok. Technika je teraz dôležitejšia než váha.'],
  [90, 'Toľko váži dospelý človek.'],
  [139, 'Už sa patrí poriadne rozcvičiť.'],
  [199, 'Toto už chce pás a niekoho, kto istí.'],
  [Infinity, 'Najprv sa nám predstavte, prosím.']
];
function draw(added) {
  document.querySelectorAll('.side').forEach(s => s.replaceChildren(...plates.map((k, i) => {
    const d = document.createElement('div');
    d.className = `plate k${k}` + (added && i === plates.length - 1 ? ' new' : ''); return d;
  })));
  const kg = 20 + 2 * plates.reduce((a, b) => a + b, 0);
  $('kg').textContent = kg + ' kg';
  $('say').textContent = lines.find(l => kg <= l[0])[1];
  const full = plates.length >= MAX;
  $('hint').textContent = full ? 'Os je plná, najprv niečo zložte' : 'Pridajte kotúče na obe strany';
  document.querySelectorAll('#plates button').forEach(b => b.disabled = full);
  $('off').disabled = $('clear').disabled = !plates.length;
}
sizes.forEach(k => {
  const b = document.createElement('button');
  b.className = 'c' + k; b.textContent = k; b.setAttribute('aria-label', `Pridať 2 × ${k} kg`);
  b.onclick = () => { if (plates.length < MAX) { plates.push(k); draw(true); } };
  $('plates').append(b);
});
$('off').onclick = () => { plates.pop(); draw(); };
$('clear').onclick = () => { plates = []; draw(); };
draw();

function openText(now) {
  const p = Object.fromEntries(new Intl.DateTimeFormat('en-GB', { timeZone: 'Europe/Bratislava', weekday: 'short', hour: '2-digit', hourCycle: 'h23' }).formatToParts(now).map(x => [x.type, x.value]));
  const h = +p.hour, days = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'], d = days.indexOf(p.weekday);
  const hours = x => x % 6 === 0 ? [8, 20] : [6, 22];
  const [from, to] = hours(d);
  if (h >= from && h < to) return `Teraz je otvorené, zatvárame o ${to}:00.`;
  if (h < from) return `Teraz je zatvorené, otvárame dnes o ${from}:00.`;
  return `Teraz je zatvorené, otvárame zajtra o ${hours((d + 1) % 7)[0]}:00.`;
}
$('open').textContent = openText(new Date());
$('form').onsubmit = e => { e.preventDefault(); $('sent').textContent = 'Toto je ukážka, rezervácia sa nikam neodoslala.'; };
