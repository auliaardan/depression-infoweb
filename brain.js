const $ = (s, el = document) => el.querySelector(s);
const calm = matchMedia('(prefers-reduced-motion: reduce)');

/* Header background, and the hero's storm cloud lifting on scroll */
const who = $('.who');
function onScroll() {
  $('.top').classList.toggle('on', scrollY > 20);
  // Finish while the figure is still in view: when the cloud's resting place nears the header.
  const range = Math.max(who.getBoundingClientRect().top + scrollY - 60, 130);
  if (!calm.matches) who.style.setProperty('--lift', Math.min(scrollY / range, 1).toFixed(3));
}
addEventListener('scroll', onScroll, { passive: true });
onScroll();

/* Small-screen menu */
const head = $('.top'), burger = $('.burger');
function menu(open) {
  head.classList.toggle('open', open);
  burger.setAttribute('aria-expanded', open);
}
burger.hidden = false;
burger.addEventListener('click', () => menu(!head.classList.contains('open')));
$('#menu').addEventListener('click', e => e.target.closest('a') && menu(false));
document.addEventListener('click', e => head.contains(e.target) || menu(false));
document.addEventListener('keydown', e => {
  if (e.key === 'Escape' && head.classList.contains('open')) { menu(false); burger.focus(); }
});

/* A footnote link opens the reference list it points into */
function openRefs() {
  if (!location.hash.startsWith('#ref')) return;
  $('#referensi').open = true;
  $(location.hash)?.scrollIntoView({ block: 'center' });
}
addEventListener('hashchange', openRefs);
openRefs();

/* PHQ-9 */
const questions = [
  'Kurang berminat atau bergairah dalam melakukan apa pun',
  'Merasa murung, sedih, atau putus asa',
  'Sulit tidur/mudah terbangun, atau terlalu banyak tidur',
  'Merasa lelah atau kurang bertenaga',
  'Kurang nafsu makan atau terlalu banyak makan',
  'Kurang percaya diri — atau merasa bahwa Anda adalah orang yang gagal atau telah mengecewakan diri sendiri atau keluarga',
  'Sulit berkonsentrasi pada sesuatu, misalnya membaca koran atau menonton televisi',
  'Bergerak atau berbicara sangat lambat sehingga orang lain memperhatikannya. Atau sebaliknya; merasa resah atau gelisah sehingga Anda lebih sering bergerak dari biasanya',
  'Merasa lebih baik mati atau ingin melukai diri sendiri dengan cara apa pun',
];
const options = ['Tidak pernah', 'Beberapa hari', 'Lebih dari separuh waktu', 'Hampir setiap hari'];

const relax = 'Coba terapi relaksasi, misalnya <a href="#napas">latihan napas</a> atau meditasi.';
const avoid = 'Hindari faktor-faktor pencetus kesedihanmu untuk sementara waktu.';
const levels = [
  { max: 4, range: '0–4', tag: 'Minimal', title: 'Gejala minimal atau tidak ada',
    text: 'Berdasarkan skoring, gejalamu belum mengarah ke depresi. Namun, nilai rendah bukan berarti kamu tidak berhak mencari pertolongan.',
    todo: ['Bila merasa butuh pertolongan, silakan hubungi ahli.', 'Ulangi skrining ini bila keadaanmu berubah.'] },
  { max: 9, range: '5–9', tag: 'Ringan', title: 'Gejala depresi ringan',
    text: 'Belakangan ini kamu mungkin merasa sedih, kehilangan motivasi, atau kurang berenergi.',
    todo: [relax, avoid, 'Ceritakan masalahmu kepada orang yang kamu percaya, atau kepada ahli bila dibutuhkan.', 'Ulangi skrining ini dalam dua minggu.'] },
  { max: 14, range: '10–14', tag: 'Sedang', title: 'Gejala depresi sedang',
    text: 'Gejalamu mungkin sudah mengganggu tidur, nafsu makan, atau konsentrasi. Mulai dari skor 10, pemeriksaan oleh tenaga kesehatan dianjurkan.',
    todo: ['Buat janji dengan psikolog, psikiater, atau dokter di puskesmas. Tidak ada yang salah dengan meminta pertolongan.', relax, avoid] },
  { max: 19, range: '15–19', tag: 'Sedang-berat', title: 'Gejala depresi sedang-berat',
    text: 'Gejalamu kemungkinan sudah mengganggu keseharian. Kondisi ini dapat ditangani, dan kamu tidak perlu menanggungnya sendiri.',
    todo: ['Temui psikolog atau psikiater dalam waktu dekat.', 'Beri tahu seseorang yang kamu percaya dan minta ditemani.', relax] },
  { max: 27, range: '20–27', tag: 'Berat', title: 'Gejala depresi berat',
    text: 'Yang kamu rasakan saat ini pasti sangat berat. Depresi dapat ditangani, dan bantuan tersedia hari ini.',
    todo: ['Sangat disarankan menemui psikiater atau psikolog sesegera mungkin.', 'Beri tahu seseorang yang kamu percaya hari ini, dan minta ditemani.', 'Bila keadaan memburuk, hubungi 119 lalu tekan 8, atau datang ke IGD terdekat.'] },
];

const quiz = $('#quiz');
let answers = [], step = 0, busy = false;

function showQuestion(focus) {
  busy = false;
  quiz.innerHTML = `
    <div class="bar" aria-hidden="true">${questions.map((_, i) => `<i class="${i < step ? 'done' : ''}"></i>`).join('')}</div>
    <div class="count"><span>Pertanyaan ${step + 1} dari ${questions.length}</span>${step ? '<button class="back" type="button">Kembali</button>' : ''}</div>
    <p class="ask" id="ask">Dalam 2 minggu terakhir, seberapa sering Anda terganggu oleh masalah berikut?</p>
    <h3 id="q" tabindex="-1" class="${focus ? 'in' : ''}">${questions[step]}</h3>
    <div class="opts" role="group" aria-labelledby="ask q">${options.map((o, i) =>
      `<button class="opt" type="button" data-v="${i}" aria-pressed="${answers[step] === i}"><i></i>${o}</button>`).join('')}</div>`;
  if (focus) $('#q').focus({ preventScroll: true });
}

function showResult() {
  const score = answers.reduce((a, b) => a + b, 0);
  const at = levels.findIndex(l => score <= l.max), level = levels[at];
  // Any answer above "never" on question 9 needs support first, whatever the total.
  const care = answers[8] > 0 ? `
    <div class="care"><b>Terima kasih sudah jujur. Kamu berharga.</b>
      <p>Kamu menjawab bahwa pikiran untuk mati atau melukai diri sempat muncul. Tolong jangan hadapi ini sendirian, berapa pun skormu. Konselor siap mendengarkan 24 jam, gratis.</p>
      <a class="btn" href="tel:119">Telepon 119, lalu tekan 8</a></div>` : '';
  const todo = care && at < 2
    ? ['Bicarakan jawabanmu ini dengan psikolog, psikiater, atau dokter secepatnya, meski skormu rendah.', ...level.todo]
    : level.todo;
  quiz.innerHTML = `
    <div class="in">${care}
      <h3 class="res" id="q" tabindex="-1">${level.title}</h3>
      <p class="score">${score} <small>dari 27</small></p>
      <ol class="scale" aria-label="Rentang skor PHQ-9">${levels.map((l, i) =>
        `<li class="${i === at ? 'me' : ''}"${i === at ? ' aria-current="true"' : ''}>${l.range}<br><span>${l.tag}</span></li>`).join('')}</ol>
      <p>${level.text}</p>
      <ul class="do">${todo.map(t => `<li>${t}</li>`).join('')}</ul>
      <details><summary>Bawa jawabanmu ke dokter atau psikolog</summary>
        <ol class="mine">${questions.map((q, i) => `<li>${q}<b>${options[answers[i]]} (${answers[i]})</b></li>`).join('')}</ol>
        <button class="btn line copy" type="button">Salin jawaban</button>
        <p class="note said" role="status"></p>
      </details>
      <p class="note">Hasil ini bukan diagnosis. Diskusikan dengan tenaga kesehatan untuk pemeriksaan lebih lanjut.</p><br>
    </div>
    <div class="acts"><a class="btn main" href="#bantuan">Lihat layanan bantuan</a><button class="btn line again" type="button">Ulangi</button></div>`;
  $('#q').focus({ preventScroll: true });
  if (quiz.getBoundingClientRect().top < 70) quiz.scrollIntoView();
}

function summary() {
  const score = answers.reduce((a, b) => a + b, 0);
  const date = new Date().toLocaleDateString('id-ID', { dateStyle: 'long' });
  return [`Skrining PHQ-9, ${date}`, `Skor: ${score} dari 27 (${levels.find(l => score <= l.max).title})`, '',
    ...questions.map((q, i) => `${i + 1}. ${q}: ${options[answers[i]]} (${answers[i]})`), '',
    'Hasil skrining mandiri, bukan diagnosis.'].join('\n');
}
const copy = (text, el, done) => navigator.clipboard.writeText(text)
  .then(() => done, () => 'Belum berhasil disalin. Coba lagi, atau ambil tangkapan layar.')
  .then(msg => { el.textContent = msg; });

quiz.addEventListener('click', e => {
  if (busy) return;
  const opt = e.target.closest('.opt');
  if (opt) {
    answers[step] = +opt.dataset.v;
    quiz.querySelectorAll('.opt').forEach(b => b.setAttribute('aria-pressed', b === opt));
    busy = true; // let the choice register visually before moving on
    setTimeout(() => { busy = false; ++step < questions.length ? showQuestion(true) : showResult(); }, 260);
  } else if (e.target.closest('.back')) { step--; showQuestion(true); }
  else if (e.target.closest('.copy')) copy(summary(), $('.said', quiz), 'Tersalin. Tempel di catatan atau pesanmu.');
  else if (e.target.closest('.again')) { answers = []; step = 0; showQuestion(true); }
});
showQuestion();

/* Share the page, without any answers */
const share = $('#share');
share.hidden = false;
share.addEventListener('click', () => {
  const url = location.origin + location.pathname;
  if (navigator.share) navigator.share({ title: document.title, url }).catch(() => {});
  else copy(url, $('#shared'), 'Tautan tersalin.');
});

/* Breathing: six rounds of 4 s in, 6 s out */
const sun = $('#sun'), cue = $('#cue'), turn = $('#turn'), breath = $('#breath');
let timer;
function breatheTo(size, seconds, text) {
  sun.style.setProperty('--t', seconds + 's');
  sun.style.setProperty('--s', size);
  cue.textContent = text;
}
function stop(text) {
  clearTimeout(timer); timer = null;
  breatheTo(0.72, 1, text);
  turn.textContent = '';
  breath.textContent = 'Mulai latihan 1 menit';
}
function round(n) {
  if (n === 6) return stop('Bagus!');
  turn.textContent = `${n + 1} dari 6`;
  breatheTo(1, 4, 'Tarik napas');
  timer = setTimeout(() => {
    breatheTo(0.72, 6, 'Embuskan');
    timer = setTimeout(round, 6000, n + 1);
  }, 4000);
}
breath.addEventListener('click', () => {
  if (timer) return stop('Siap?');
  breath.textContent = 'Berhenti';
  round(0);
});
