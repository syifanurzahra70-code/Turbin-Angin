
  // ===== STARS =====
  const sc = document.getElementById('stars');
  for (let i = 0; i < 60; i++) {
    const s = document.createElement('div');
    s.className = 'star';
    s.style.cssText = `left:${Math.random()*100}%;top:${Math.random()*70}%;animation-delay:${Math.random()*3}s;animation-duration:${1.5+Math.random()*2}s;width:${1+Math.random()*3}px;height:${1+Math.random()*3}px`;
    sc.appendChild(s);
  }

  function toggleMenu() {
  const hamburger = document.getElementById('hamburger');
  const navLinks = document.getElementById('navLinks');
  const overlay = document.getElementById('navOverlay');

  hamburger.classList.toggle('open');
  navLinks.classList.toggle('open');
  overlay.classList.toggle('open');
}

function closeMenu() {
  document.getElementById('hamburger').classList.remove('open');
  document.getElementById('navLinks').classList.remove('open');
  document.getElementById('navOverlay').classList.remove('open');
}

  // ===== NAVBAR HIGHLIGHT ON SCROLL =====
  const sections = ['hero','simulasi','statistik','cara-kerja','kuis'];
  window.addEventListener('scroll', () => {
    let cur = 'hero';
    sections.forEach(id => {
      const el = document.getElementById(id);
      if (el && window.scrollY >= el.offsetTop - 100) cur = id;
    });
    document.querySelectorAll('.nav-links a').forEach(a => {
      a.classList.toggle('active', a.getAttribute('href') === '#' + cur);
    });
  });

  // ===== DAY/NIGHT =====
  let isDay = false;
 function toggleDay() {
  isDay = !isDay;
  document.body.classList.toggle('day', isDay);
  const label = isDay ? '🌙 Malam' : '☀️ Siang';


  document.querySelectorAll('.btn-daynight').forEach(btn => {
    btn.textContent = label;
  });
}

  // ===== TURBINE =====
  let angle = 0, animId = null;
  function rotateBlade() {
    angle = (angle + 2) % 360;
    document.getElementById('blades').setAttribute('transform', 'translate(60,70) rotate(' + angle + ')');
    animId = requestAnimationFrame(rotateBlade);
  }
  function toggleTurbine(on) {
    const turbine = document.getElementById('turbineWrap');
    const house   = document.getElementById('houseWrap');
    const cable   = document.getElementById('cableWrap');
    const sky     = document.getElementById('sky');
    if (on) {
      turbine.classList.add('show-bolt');
      house.classList.add('house-lit');
      cable.classList.add('cable-active');
      sky.classList.add('active');
      document.getElementById('statusOn').style.opacity  = '1';
      document.getElementById('statusOff').style.opacity = '0.2';
      if (!animId) rotateBlade();
    } else {
      cancelAnimationFrame(animId); animId = null;
      turbine.classList.remove('show-bolt');
      house.classList.remove('house-lit');
      cable.classList.remove('cable-active');
      sky.classList.remove('active');
      document.getElementById('statusOn').style.opacity  = '0.2';
      document.getElementById('statusOff').style.opacity = '1';
    }
  }

  // ===== STATS COUNTER =====
  let statsAnimated = false;
  function animCount(el, target) {
    let v = 0, step = target / 80;
    const t = setInterval(() => {
      v = Math.min(v + step, target);
      el.textContent = Math.floor(v).toLocaleString('id-ID');
      if (v >= target) clearInterval(t);
    }, 16);
  }
  const obs = new IntersectionObserver(entries => {
    if (entries[0].isIntersecting && !statsAnimated) {
      statsAnimated = true;
      document.querySelectorAll('[data-target]').forEach(el => animCount(el, +el.dataset.target));
    }
  }, { threshold: 0.3 });
  obs.observe(document.getElementById('statistik'));

  // ===== QUIZ =====
  const questions = [
    { q:"Apa yang menggerakkan bilah (blade) pada turbin angin?", opts:["Air sungai","Energi angin","Bahan bakar solar","Tenaga uap"], ans:1, exp:"Bilah turbin angin digerakkan oleh energi kinetik angin yang berhembus." },
    { q:"Alat apa yang mengubah energi gerak rotasi menjadi energi listrik?", opts:["Transformator","Aki","Generator","Baterai"], ans:2, exp:"Generator adalah alat yang mengubah energi mekanik (rotasi) menjadi energi listrik." },
    { q:"Apa keuntungan utama menggunakan energi angin sebagai sumber listrik?", opts:["Tidak tergantung pada kondisi cuaca","Membutuhkan lahan yang sangat sempit","Ramah Lingkungan dan tidak menghasilkan emisi karbon","Biaya Pembuatan turbin sangat murah"], ans:2, exp:"Sumber energi bersih yang tidak habis dan tidak menghasilkan polusi udara CO₂" },
    { q:"Mengapa turbin angin disebut energi terbarukan?", opts:["Karena bisa dibakar ulang","Karena pakai bahan bakar khusus","Karena tidak menghasilkan emisi dan angin tidak habis","Karena harganya murah"], ans:2, exp:"Turbin angin tidak menghasilkan emisi karbon dan angin adalah sumber yang tidak akan habis." },
    { q:"1 turbin angin 2 MW dapat memasok listrik untuk berapa rumah per tahun?", opts:["~40 rumah","~400 rumah","~4.000 rumah","~40.000 rumah"], ans:1, exp:"Satu turbin angin 2 MW dapat memasok sekitar 400 rumah tangga dalam setahun." }
  ];
  let curQ = 0, score = 0, answered = false;

  function loadQ() {
    const q = questions[curQ];
    document.getElementById('quizProgress').textContent = 'Soal ' + (curQ+1) + ' / ' + questions.length;
    document.getElementById('quizQuestion').textContent = q.q;
    const fb = document.getElementById('quizFeedback');
    fb.className = 'quiz-feedback'; fb.textContent = '';
    answered = false;
    document.getElementById('btnNext').disabled = true;
    document.getElementById('btnNext').textContent = curQ === questions.length-1 ? 'Lihat Hasil 🏆' : 'Selanjutnya →';
    const optsEl = document.getElementById('quizOptions');
    optsEl.innerHTML = '';
    q.opts.forEach((opt, i) => {
      const b = document.createElement('button');
      b.className = 'quiz-opt'; b.textContent = opt;
      b.onclick = () => selectAns(i);
      optsEl.appendChild(b);
    });
  }

  function selectAns(idx) {
    if (answered) return;
    answered = true;
    const q = questions[curQ];
    document.querySelectorAll('.quiz-opt').forEach((b, i) => {
      b.disabled = true;
      if (i === q.ans) b.classList.add('correct');
      else if (i === idx) b.classList.add('wrong');
    });
    const fb = document.getElementById('quizFeedback');
    const correct = idx === q.ans;
    if (correct) score++;
    fb.textContent = (correct ? '✅ Benar! ' : '❌ Kurang tepat. ') + q.exp;
    fb.className = 'quiz-feedback ' + (correct ? 'correct' : 'wrong') + ' show';
    document.getElementById('quizScoreLive').textContent = 'Skor: ' + score;
    document.getElementById('btnNext').disabled = false;
  }

  function nextQuestion() {
    curQ++;
    if (curQ >= questions.length) showResult();
    else loadQ();
  }

  function showResult() {
    document.getElementById('quizCard').style.display = 'none';
    const el = document.getElementById('quizScore');
    el.classList.add('show');
    document.getElementById('scoreFinal').textContent = score + ' / ' + questions.length;
    const msgs = ['Terus semangat belajar! 💪', 'Lumayan! Baca lagi materinya 📚', 'Bagus sekali! 👏', 'Hampir sempurna! ⭐', 'Luar biasa! Kamu ahlinya! 🏆'];
    document.getElementById('scoreMsg').textContent = msgs[score] || msgs[4];
  }

  function restartQuiz() {
    curQ = 0; score = 0; answered = false;
    document.getElementById('quizCard').style.display = 'block';
    document.getElementById('quizScore').classList.remove('show');
    document.getElementById('quizScoreLive').textContent = 'Skor: 0';
    loadQ();
  }

  loadQ();
