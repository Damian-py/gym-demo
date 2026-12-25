const $ = id => document.getElementById(id);
const kinds = [
  ['sila', 'Štyri stojany, dve lavičky a jednoručky do 50 kíl.', 'Kedykoľvek, keď je otvorené.', 'Rad ťažkých jednoručiek v teplom svetle'],
  ['bicykle', 'Bicykle, laná a krátke kolá. Tempo si určíte sami.', 'Utorok a štvrtok o 18:00.', 'Rad bicyklov a stojan s činkou vo svetlej hale'],
  ['ring', 'Vrecia, lapy a ring. Rukavice na začiatok požičiame.', 'Pondelok a streda o 19:00.', 'Boxer zozadu so zdvihnutými zabandážovanými rukami'],
  ['cinka', 'Hodina jeden na jedného. Plán dostanete domov.', 'Čas si dohodnete spolu.', 'Naložená činka na zemi, za ňou stojí tréner']
];
const stage = $('stage'), words = [...$('words').children];
const photos = kinds.map(([file, , , alt], i) => {
  if (!i) return stage.firstElementChild;
  const im = new Image(); im.src = `img/${file}.jpg`; im.alt = alt; stage.append(im); return im;
});
function pick(i) {
  words.forEach((w, n) => w.setAttribute('aria-pressed', n === i));
  photos.forEach((p, n) => { p.classList.toggle('on', n === i); p.setAttribute('aria-hidden', n !== i); });
  $('what').textContent = kinds[i][1]; $('when').textContent = kinds[i][2];
  $('kind').selectedIndex = i;
}
words.forEach((w, i) => w.onclick = () => pick(i));
const start = new URLSearchParams(location.search).get('k');
pick(/^[0-3]$/.test(start) ? +start : 0);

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
