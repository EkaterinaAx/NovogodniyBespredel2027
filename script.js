
/* =========================================================
   НОВОГОДНИЙ БЕСПРЕДЕЛ 2027 — логика викторины
   ========================================================= */

/* ===== ВОПРОСЫ ===== */
const QUESTIONS = [
  {q:"Что первым делом делает человек 1 января?",
   a:["Начинает новую жизнь","Проверяет, осталась ли еда","Обещает больше никогда не пить","Пытается вспомнить, какой сегодня день"],
   c:3, comment:"Поздравляем! Ваш мозг успешно загрузился. Обновление системы завершено на 3%."},
  {q:"Если коллега говорит «Я буквально на пять минут», сколько это?",
   a:["Пять минут","Пятнадцать минут","До следующего Нового года","Пока не закончится кофе"],
   c:2, comment:"Пять минут в офисе — это отдельная единица измерения времени."},
  {q:"Почему Дед Мороз не работает в офисе?",
   a:["Не любит дедлайны","Не хочет заполнять отчёты","У него слишком много красных флагов","Все варианты правильные"],
   c:3, comment:"Отдел кадров уже пытается его найти. Но он опять ушёл в отпуск."},
  {q:"Что самое невероятное может произойти 31 декабря?",
   a:["Все задачи выполнены","Никто не опоздал","Принтер работает","Все варианты одновременно"],
   c:3, comment:"Это не чудо. Это сбой в матрице."},
  {q:"Как понять, что праздник удался?",
   a:["Все танцуют","Все смеются","Кто-то уже фотографируется с ёлкой","Никто не помнит, кто включил музыку"],
   c:3, comment:"Следствие ведут корпоративные детективы."},
  {q:"Что произойдёт, если оставить тазик оливье без присмотра?",
   a:["Он исчезнет","Появится второй тазик","Кто-то скажет: «Я только попробовать»","Всё перечисленное"],
   c:3, comment:"Оливье — это не салат. Это образ жизни."},
  {q:"Что нельзя говорить человеку 31 декабря?",
   a:["С Новым годом!","Где салаты?","Давай обсудим рабочие задачи","Передай мандарины"],
   c:2, comment:"За такое можно лишиться мандарина и уважения коллектива."},
  {q:"Почему снеговик не ходит в спортзал?",
   a:["Боится растаять","У него нет абонемента","Он и так в отличной форме","Не хочет худеть к лету"],
   c:0, comment:"Главное — не перегреваться. Особенно на корпоративе."},
  {q:"Куда исчезают деньги перед Новым годом?",
   a:["Подарки","Продукты","Украшения","В другое измерение"],
   c:3, comment:"Финансовая аналитика подтверждает: деньги ушли за мандаринами и не вернулись."},
  {q:"Что является самым важным навыком 1 января?",
   a:["Быстро находить воду","Узнавать людей по голосу","Проверять фотографии","Делать вид, что всё было под контролем"],
   c:3, comment:"Профессиональный уровень: корпоративный ниндзя."},
  {q:"Какое обещание чаще всего даётся в новогоднюю ночь?",
   a:["Начну заниматься спортом","Буду правильно питаться","Буду меньше сидеть в телефоне","Всё сразу, начиная с понедельника"],
   c:3, comment:"Понедельник уже направил официальный отказ."},
  {q:"Что самое страшное получить на корпоративе?",
   a:["Носки","Ежедневник","Кружку с надписью «Лучший сотрудник»","Подарок, который ты сам подарил год назад"],
   c:3, comment:"Экономика замкнутого подарочного цикла."},
  {q:"Почему ёлка лучше некоторых людей?",
   a:["Всегда нарядная","Не спорит","Не задаёт вопросов","Не просит срочно созвониться"],
   c:3, comment:"Ёлка — идеальный коллега. Особенно в декабре."},
  {q:"Сколько мандаринов можно съесть за один вечер?",
   a:["Один","Три","Пять","Пока не начнёшь пахнуть Новым годом"],
   c:3, comment:"Вы официально стали главным источником витамина С."},
  {q:"Кто обычно первым выходит танцевать?",
   a:["Самый смелый","Самый весёлый","Тот, кто сказал, что не будет танцевать","Директор танцевального движения"],
   c:2, comment:"Классический сюжет: обещал сидеть, теперь танцует с салфеткой."},
  {q:"Когда лучше всего выполнять рабочие задачи перед праздниками?",
   a:["За месяц","За неделю","За день","Когда уже выключили свет"],
   c:3, comment:"Это называется управление временем по новогодней системе."},
  {q:"Что ждёт человека, который в январе сказал «В этом году точно без стресса»?",
   a:["Спокойствие","Гармония","Дзен","Первое срочное совещание 3 января"],
   c:3, comment:"Звёзды предупреждали. Просто календарь не читали."},
  {q:"Что общего у Деда Мороза и хорошего руководителя?",
   a:["Оба появляются неожиданно","Оба обещают подарки","Оба знают, кто плохо себя вёл","Всё перечисленное"],
   c:3, comment:"Служба внутреннего контроля уже выехала."},
  {q:"Что обязательно произойдёт в новом году?",
   a:["Будет много планов","Появятся новые задачи","Кто-то скажет «Давайте после праздников»","Всё перечисленное"],
   c:3, comment:"Предсказание настолько точное, что даже календарь испугался."},
  {q:"Что на самом деле самое главное в Новом году?",
   a:["Деньги","Успех","Здоровье","Чтобы все были счастливы, здоровы, рядом и чтобы было поменьше рабочих чатов"],
   c:3, comment:"Вот это правильный ответ! Пусть в новом году будет больше радости, путешествий, любви, денег и мира в наших домах!"}
];
const LETTERS = ["А","Б","В","Г"];

/* ===== СОСТОЯНИЕ ===== */
const STATE_KEY = "nybedlam2027_v1";
let state = {
  current: 0,
  score: 0,
  correctCount: 0,
  answers: new Array(QUESTIONS.length).fill(null), // индекс выбранного или null
  revealed: new Array(QUESTIONS.length).fill(false),
  timerDuration: 20,
  soundOn: true,
  volume: 0.6
};

/* ===== WEB AUDIO API ===== */
let audioCtx = null;
let musicTimer = null;
let musicOn = true;

function initAudio(){
  if(audioCtx) return;
  try{ audioCtx = new (window.AudioContext||window.webkitAudioContext)(); }
  catch(e){ audioCtx = null; }
}

function playTone(freq, duration=0.2, type="sine", vol=0.3, delay=0){
  try{
    if(!state.soundOn || !audioCtx) return;
    if(audioCtx.state === "suspended") audioCtx.resume();
    const t = audioCtx.currentTime + delay;
    const osc = audioCtx.createOscillator();
    const gain = audioCtx.createGain();
    osc.type = type; osc.frequency.value = freq;
    gain.gain.setValueAtTime(0, t);
    gain.gain.linearRampToValueAtTime(vol*state.volume, t+0.01);
    gain.gain.exponentialRampToValueAtTime(0.001, t+duration);
    osc.connect(gain); gain.connect(audioCtx.destination);
    osc.start(t); osc.stop(t+duration+0.05);
  }catch(e){ console.warn("playTone error:", e); }
}

function sfxCorrect(){
  playTone(523.25,0.12,"triangle",0.4,0);    // C5
  playTone(659.25,0.12,"triangle",0.4,0.12);  // E5
  playTone(783.99,0.25,"triangle",0.4,0.24);  // G5
}
function sfxWrong(){
  playTone(220,0.15,"sawtooth",0.3,0);
  playTone(165,0.3,"sawtooth",0.3,0.15);
}
function sfxTick(){ playTone(880,0.05,"square",0.15); }
function sfxTimeUp(){
  playTone(440,0.2,"square",0.3,0);
  playTone(330,0.2,"square",0.3,0.2);
  playTone(220,0.4,"square",0.3,0.4);
}
function sfxClick(){ playTone(600,0.05,"square",0.2); }
function sfxFanfare(){
  const notes = [523.25,659.25,783.99,1046.5,783.99,1046.5];
  notes.forEach((f,i)=>playTone(f,0.25,"triangle",0.4,i*0.18));
}

/* Простая фоновая мелодия (Jingle Bells мотив) — зацикленная */
const JINGLE = [
  [659.25,.3],[659.25,.3],[659.25,.6],
  [659.25,.3],[659.25,.3],[659.25,.6],
  [659.25,.3],[783.99,.3],[523.25,.3],[587.33,.3],
  [659.25,1.0],
  [698.46,.3],[698.46,.3],[698.46,.5],[698.46,.2],
  [698.46,.3],[659.25,.3],[659.25,.3],[659.25,.2],
  [659.25,.3],[587.33,.3],[587.33,.3],[659.25,.3],
  [587.33,.6],[783.99,.6]
];
function startMusic(){
  if(!audioCtx || !musicOn) return;
  stopMusic();
  let i = 0;
  function loop(){
    if(!musicOn) return;
    const [freq,dur] = JINGLE[i % JINGLE.length];
    playTone(freq, dur*0.9, "triangle", 0.12);
    // бас
    playTone(freq/2, dur*0.9, "sine", 0.08);
    i++;
    musicTimer = setTimeout(loop, dur*1000);
  }
  loop();
}
function stopMusic(){ if(musicTimer){ clearTimeout(musicTimer); musicTimer=null; } }

/* ===== СНЕГ (canvas) ===== */
const snowCanvas = document.getElementById("snowCanvas");
const snowCtx = snowCanvas.getContext("2d");
let flakes = [];
function resizeSnow(){
  snowCanvas.width = innerWidth; snowCanvas.height = innerHeight;
  flakes = [];
  const count = Math.min(120, Math.floor(innerWidth/12));
  for(let i=0;i<count;i++){
    flakes.push({
      x:Math.random()*innerWidth, y:Math.random()*innerHeight,
      r:Math.random()*3+1, vy:Math.random()*1+0.5, vx:(Math.random()-0.5)*0.5,
      o:Math.random()*0.6+0.4
    });
  }
}
function drawSnow(){
  snowCtx.clearRect(0,0,snowCanvas.width,snowCanvas.height);
  for(const f of flakes){
    snowCtx.beginPath();
    snowCtx.arc(f.x,f.y,f.r,0,Math.PI*2);
    snowCtx.fillStyle = `rgba(255,255,255,${f.o})`;
    snowCtx.fill();
    f.y += f.vy; f.x += f.vx;
    if(f.y > innerHeight){ f.y=-5; f.x=Math.random()*innerWidth; }
    if(f.x < 0) f.x = innerWidth; if(f.x > innerWidth) f.x = 0;
  }
  requestAnimationFrame(drawSnow);
}
resizeSnow(); drawSnow();
addEventListener("resize", resizeSnow);

/* ===== КОНФЕТТИ (canvas) ===== */
const confCanvas = document.getElementById("confettiCanvas");
const confCtx = confCanvas.getContext("2d");
let confetti = [];
function resizeConf(){ confCanvas.width=innerWidth; confCanvas.height=innerHeight; }
resizeConf(); addEventListener("resize",resizeConf);

function burstConfetti(count=120){
  const colors = ["#ff0040","#ffd700","#2ecc71","#ffffff","#00d4ff","#ff8c00"];
  for(let i=0;i<count;i++){
    confetti.push({
      x:innerWidth/2, y:innerHeight/2,
      vx:(Math.random()-0.5)*14, vy:(Math.random()-1)*14,
      g:0.25, size:Math.random()*8+4,
      color:colors[Math.floor(Math.random()*colors.length)],
      rot:Math.random()*Math.PI*2, vr:(Math.random()-0.5)*0.3,
      life:180
    });
  }
}
function drawConfetti(){
  confCtx.clearRect(0,0,confCanvas.width,confCanvas.height);
  for(let i=confetti.length-1;i>=0;i--){
    const c = confetti[i];
    c.vy += c.g; c.x += c.vx; c.y += c.vy; c.rot += c.vr; c.life--;
    if(c.life<=0 || c.y>innerHeight+50){ confetti.splice(i,1); continue; }
    confCtx.save();
    confCtx.translate(c.x,c.y); confCtx.rotate(c.rot);
    confCtx.fillStyle = c.color;
    confCtx.fillRect(-c.size/2,-c.size/2,c.size,c.size*0.5);
    confCtx.restore();
  }
  requestAnimationFrame(drawConfetti);
}
drawConfetti();

/* ===== ГИРЛЯНДА ===== */
(function buildGarland(){
  const g = document.getElementById("garland");
  const colors = ["#ff0040","#ffd700","#2ecc71","#00d4ff","#ff8c00","#ff00ff"];
  const count = Math.floor(innerWidth/30);
  for(let i=0;i<count;i++){
    const b = document.createElement("div");
    b.className = "bulb";
    const col = colors[i%colors.length];
    b.style.background = col; b.style.color = col;
    b.style.animationDelay = (Math.random()*1.5)+"s";
    g.appendChild(b);
  }
})();

/* ===== DOM ===== */
const $ = id => document.getElementById(id);
const screens = { start:$("startScreen"), game:$("gameScreen"), final:$("finalScreen") };

function showScreen(name){
  Object.values(screens).forEach(s=>s.classList.remove("active"));
  screens[name].classList.add("active");
}

/* ===== ТАЙМЕР ===== */
let timerInterval = null;
let timeLeft = 0;
let timerPaused = false;

function startTimer(){
  stopTimer();
  timeLeft = state.timerDuration;
  updateTimerUI();
  timerInterval = setInterval(()=>{
    if(timerPaused) return;
    timeLeft--;
    if(timeLeft<=5 && timeLeft>0) sfxTick();
    updateTimerUI();
    if(timeLeft<=0){
      stopTimer();
      sfxTimeUp();
      onTimeUp();
    }
  },1000);
}
function stopTimer(){ if(timerInterval){ clearInterval(timerInterval); timerInterval=null; } }
function updateTimerUI(){
  $("timerText").textContent = timeLeft;
  const pct = timeLeft/state.timerDuration;
  const total = 339.292;
  $("timerFg").style.strokeDashoffset = total*(1-pct);
  $("timerFg").classList.toggle("danger", timeLeft<=5);
}
function onTimeUp(){
  // если ответ не выбран — считаем как пропуск
  const i = state.current;
  if(state.answers[i]===null){
    state.revealed[i] = true;
    renderQuestion();
  }
}

/* ===== РЕНДЕР ВОПРОСА ===== */
function renderQuestion(){
  const i = state.current;
  const q = QUESTIONS[i];
  $("qNum").textContent = i+1;
  $("score").textContent = state.score;
  $("correctCount").textContent = state.correctCount;
  $("progressFill").style.width = ((i+1)/QUESTIONS.length*100)+"%";
  $("questionText").textContent = q.q;

  const ansBox = $("answers");
  ansBox.innerHTML = "";
  q.a.forEach((text,idx)=>{
    const btn = document.createElement("button");
    btn.className = "answer";
    btn.innerHTML = `<span class="letter">${LETTERS[idx]}</span><span>${text}</span>`;
    btn.onclick = ()=>selectAnswer(idx);

    if(state.answers[i]!==null || state.revealed[i]){
      btn.classList.add("disabled");
      if(state.revealed[i]){
        if(idx===q.c) btn.classList.add("correct");
        else if(state.answers[i]===idx) btn.classList.add("wrong");
      }
    }
    ansBox.appendChild(btn);
  });

  const comment = $("comment");
  if(state.revealed[i]){
    comment.textContent = "💬 " + q.comment;
    comment.classList.add("show");
  } else {
    comment.textContent = "";
    comment.classList.remove("show");
  }

  $("nextBtn").classList.toggle("hidden", !(state.answers[i]!==null || state.revealed[i]));
  $("nextBtn").textContent = (i===QUESTIONS.length-1) ? "🏁 К финалу!" : "Следующий вопрос ➡";

  startTimer();
}

/* ===== ВЫБОР ОТВЕТА ===== */
function selectAnswer(idx){
  const i = state.current;
  if(state.answers[i]!==null) return; // защита от двойного
  state.answers[i] = idx;
  const correct = idx === QUESTIONS[i].c;
  if(correct){
    state.score++;
    state.correctCount++;
    sfxCorrect();
    burstConfetti(60);
  } else {
    sfxWrong();
  }
  state.revealed[i] = true;
  saveState();
  renderQuestion();
}

/* ===== НАВИГАЦИЯ ===== */
function nextQuestion(){
  sfxClick();
  if(state.current < QUESTIONS.length-1){
    state.current++;
    saveState();
    renderQuestion();
  } else {
    showFinal();
  }
}
function prevQuestion(){
  sfxClick();
  if(state.current>0){ state.current--; saveState(); renderQuestion(); }
}
function skipQuestion(){
  sfxClick();
  const i = state.current;
  if(state.answers[i]===null){ state.answers[i] = -1; } // пропуск
  state.revealed[i] = true;
  saveState();
  renderQuestion();
}
function revealAnswer(){
  const i = state.current;
  if(state.revealed[i]) return;
  state.revealed[i] = true;
  saveState();
  renderQuestion();
  sfxClick();
}

/* ===== ФИНАЛ ===== */
function showFinal(){
  stopTimer();
  showScreen("final");
  const total = QUESTIONS.length;
  const pct = Math.round(state.correctCount/total*100);
  $("finalScore").textContent = state.score;
  $("finalCorrect").textContent = state.correctCount + "/" + total;
  $("finalPercent").textContent = pct + "%";

  let rank, desc;
  if(state.score>=18){ rank="👑 НОВОГОДНИЙ ГЕНИЙ!"; desc="Даже Дед Мороз списывает у вас!"; }
  else if(state.score>=15){ rank="🍊 ГЛАВНЫЙ ЭКСПЕРТ ПО МАНДАРИНАМ И ЖИЗНИ!"; desc="Ваш мозг в идеальной праздничной форме!"; }
  else if(state.score>=11){ rank="🎉 ЧЕЛОВЕК-ПРАЗДНИК!"; desc="Мозг ещё работает, но уже с перебоями!"; }
  else if(state.score>=7){ rank="🥗 ЖЕРТВА ОЛИВЬЕ!"; desc="Вы старались, и это уже подвиг!"; }
  else { rank="🎭 ЛЕГЕНДА КОРПОРАТИВА!"; desc="Вы пришли не за знаниями, а за атмосферой!"; }
  $("rank").textContent = rank;
  $("rankDesc").textContent = desc;

  sfxFanfare();
  burstConfetti(250);
  setTimeout(()=>burstConfetti(200), 600);
  setTimeout(()=>burstConfetti(200), 1200);
}

/* ===== ПЕРЗАПУСК ===== */
function resetGame(){
  state = {
    current:0, score:0, correctCount:0,
    answers:new Array(QUESTIONS.length).fill(null),
    revealed:new Array(QUESTIONS.length).fill(false),
    timerDuration:20, soundOn:state.soundOn, volume:state.volume
  };
  saveState();
  stopTimer();
  showScreen("start");
}

/* ===== LOCALSTORAGE ===== */
function saveState(){
  try{ localStorage.setItem(STATE_KEY, JSON.stringify(state)); }catch(e){}
}
function loadState(){
  try{
    const s = localStorage.getItem(STATE_KEY);
    if(!s) return false;
    const loaded = JSON.parse(s);
    if(loaded && loaded.answers && loaded.answers.length===QUESTIONS.length){
      state = Object.assign(state, loaded);
      return true;
    }
  }catch(e){}
  return false;
}

/* ===== ПАУЗА ===== */
function togglePause(){
  const overlay = $("pauseOverlay");
  if(overlay.classList.contains("hidden")){
    overlay.classList.remove("hidden");
    timerPaused = true;
    stopMusic();
  } else {
    overlay.classList.add("hidden");
    timerPaused = false;
    if(musicOn) startMusic();
  }
}

/* ===== ПОЛНЫЙ ЭКРАН ===== */
function toggleFS(){
  if(!document.fullscreenElement){
    document.documentElement.requestFullscreen?.();
  } else {
    document.exitFullscreen?.();
  }
}

/* ===== ПАНЕЛЬ ВЕДУЩЕГО ===== */
function toggleHost(){
  $("hostPanel").classList.toggle("hidden");
  $("hostScore").textContent = state.score;
}

/* ===== СОБЫТИЯ ===== */
$("startBtn").onclick = ()=>{
  try{
    console.log("🎅 Старт игры...");
    initAudio();
    if(audioCtx && audioCtx.state === "suspended"){
      audioCtx.resume().then(()=>console.log("🔊 Audio resumed"));
    }
    // Надёжное определение состояния звука (не по тексту кнопки)
    const soundBtn = $("soundToggleStart");
    state.soundOn = soundBtn.textContent.trim() === "ВКЛ";
    state.volume = (+$("volumeStart").value) / 100;
    musicOn = state.soundOn;
    saveState();

    showScreen("game");
    renderQuestion();
    burstConfetti(150);
    sfxFanfare();
    if(musicOn) startMusic();
    console.log("✅ Игра запущена");
  }catch(err){
    console.error("❌ Ошибка старта:", err);
    alert("Упс! Что-то пошло не так. Попробуй обновить страницу (F5).\n\n" + err.message);
  }
};

$("soundToggleStart").onclick = ()=>{
  const b = $("soundToggleStart");
  const isOn = b.textContent.trim() === "ВКЛ";
  b.textContent = isOn ? "ВЫКЛ" : "ВКЛ";
  sfxClick();
};

$("nextBtn").onclick = nextQuestion;
$("prevBtn").onclick = prevQuestion;
$("skipBtn").onclick = skipQuestion;
$("revealBtn").onclick = revealAnswer;
$("pauseBtn").onclick = togglePause;
$("resumeBtn").onclick = togglePause;
$("fsBtn").onclick = toggleFS;
$("hostBtn").onclick = toggleHost;

$("soundToggleGame").onclick = ()=>{
  state.soundOn = !state.soundOn;
  musicOn = state.soundOn;
  $("soundToggleGame").textContent = state.soundOn ? "🔊" : "🔇";
  if(!state.soundOn) stopMusic();
  else if(audioCtx) startMusic();
  saveState();
};

$("replayBtn").onclick = ()=>{ resetGame(); };
$("hnyBtn").onclick = ()=>{
  burstConfetti(300);
  sfxFanfare();
  alert("
