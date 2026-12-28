
// ==========================================
// НОВОГОДНИЙ БЕСПРЕДЕЛ 2027
// Полная логика интерактивной викторины
// ==========================================

"use strict";

// ВСЕ 20 ВОПРОСОВ

const questions = [
  {
    title: "Новогодняя психология",
    question: "Что первым делом делает человек 1 января?",
    answers: [
      "А. Начинает новую жизнь.",
      "Б. Проверяет, осталась ли еда.",
      "В. Обещает больше никогда не пить.",
      "Г. Пытается вспомнить, какой сегодня день."
    ],
    correctAnswer: 3,
    comment: "Поздравляем! Ваш мозг успешно загрузился. Обновление системы завершено на 3%."
  },
  {
    title: "Офисный Новый год",
    question: "Если коллега говорит «Я буквально на пять минут», сколько это?",
    answers: [
      "А. Пять минут.",
      "Б. Пятнадцать минут.",
      "В. До следующего Нового года.",
      "Г. Пока не закончится кофе."
    ],
    correctAnswer: 2,
    comment: "Пять минут в офисе — это отдельная единица измерения времени."
  },
  {
    title: "Дед Мороз",
    question: "Почему Дед Мороз не работает в офисе?",
    answers: [
      "А. Не любит дедлайны.",
      "Б. Не хочет заполнять отчёты.",
      "В. У него слишком много красных флагов.",
      "Г. Все варианты правильные."
    ],
    correctAnswer: 3,
    comment: "Отдел кадров уже пытается его найти. Но он опять ушёл в отпуск."
  },
  {
    title: "Новогоднее чудо",
    question: "Что самое невероятное может произойти 31 декабря?",
    answers: [
      "А. Все задачи выполнены.",
      "Б. Никто не опоздал.",
      "В. Принтер работает.",
      "Г. Все варианты одновременно."
    ],
    correctAnswer: 3,
    comment: "Это не чудо. Это сбой в матрице."
  },
  {
    title: "Праздничный интеллект",
    question: "Как понять, что праздник удался?",
    answers: [
      "А. Все танцуют.",
      "Б. Все смеются.",
      "В. Кто-то уже фотографируется с ёлкой.",
      "Г. Никто не помнит, кто включил музыку."
    ],
    correctAnswer: 3,
    comment: "Следствие ведут корпоративные детективы."
  },
  {
    title: "Оливье",
    question: "Что произойдёт, если оставить тазик оливье без присмотра?",
    answers: [
      "А. Он исчезнет.",
      "Б. Появится второй тазик.",
      "В. Кто-то скажет: «Я только попробовать».",
      "Г. Всё перечисленное."
    ],
    correctAnswer: 3,
    comment: "Оливье — это не салат. Это образ жизни."
  },
  {
    title: "Новогодняя магия",
    question: "Что нельзя говорить человеку 31 декабря?",
    answers: [
      "А. С Новым годом!",
      "Б. Где салаты?",
      "В. Давай обсудим рабочие задачи.",
      "Г. Передай мандарины."
    ],
    correctAnswer: 2,
    comment: "За такое можно лишиться мандарина и уважения коллектива."
  },
  {
    title: "Снеговик",
    question: "Почему снеговик не ходит в спортзал?",
    answers: [
      "А. Боится растаять.",
      "Б. У него нет абонемента.",
      "В. Он и так в отличной форме.",
      "Г. Не хочет худеть к лету."
    ],
    correctAnswer: 0,
    comment: "Главное — не перегреваться. Особенно на корпоративе."
  },
  {
    title: "Новогодний бюджет",
    question: "Куда исчезают деньги перед Новым годом?",
    answers: [
      "А. Подарки.",
      "Б. Продукты.",
      "В. Украшения.",
      "Г. В другое измерение."
    ],
    correctAnswer: 3,
    comment: "Финансовая аналитика подтверждает: деньги ушли за мандаринами и не вернулись."
  },
  {
    title: "Утро после корпоратива",
    question: "Что является самым важным навыком 1 января?",
    answers: [
      "А. Быстро находить воду.",
      "Б. Узнавать людей по голосу.",
      "В. Проверять фотографии.",
      "Г. Делать вид, что всё было под контролем."
    ],
    correctAnswer: 3,
    comment: "Профессиональный уровень: корпоративный ниндзя."
  },
  {
    title: "Новогодние обещания",
    question: "Какое обещание чаще всего даётся в новогоднюю ночь?",
    answers: [
      "А. Начну заниматься спортом.",
      "Б. Буду правильно питаться.",
      "В. Буду меньше сидеть в телефоне.",
      "Г. Всё сразу, начиная с понедельника."
    ],
    correctAnswer: 3,
    comment: "Понедельник уже направил официальный отказ."
  },
  {
    title: "Подарки",
    question: "Что самое страшное получить на корпоративе?",
    answers: [
      "А. Носки.",
      "Б. Ежедневник.",
      "В. Кружку с надписью «Лучший сотрудник».",
      "Г. Подарок, который ты сам подарил год назад."
    ],
    correctAnswer: 3,
    comment: "Экономика замкнутого подарочного цикла."
  },
  {
    title: "Ёлка",
    question: "Почему ёлка лучше некоторых людей?",
    answers: [
      "А. Всегда нарядная.",
      "Б. Не спорит.",
      "В. Не задаёт вопросов.",
      "Г. Не просит срочно созвониться."
    ],
    correctAnswer: 3,
    comment: "Ёлка — идеальный коллега. Особенно в декабре."
  },
  {
    title: "Тайна мандаринов",
    question: "Сколько мандаринов можно съесть за один вечер?",
    answers: [
      "А. Один.",
      "Б. Три.",
      "В. Пять.",
      "Г. Пока не начнёшь пахнуть Новым годом."
    ],
    correctAnswer: 3,
    comment: "Вы официально стали главным источником витамина С."
  },
  {
    title: "Корпоративный танцпол",
    question: "Кто обычно первым выходит танцевать?",
    answers: [
      "А. Самый смелый.",
      "Б. Самый весёлый.",
      "В. Тот, кто сказал, что не будет танцевать.",
      "Г. Директор танцевального движения."
    ],
    correctAnswer: 2,
    comment: "Классический сюжет: обещал сидеть, теперь танцует с салфеткой."
  },
  {
    title: "Новогодний дедлайн",
    question: "Когда лучше всего выполнять рабочие задачи перед праздниками?",
    answers: [
      "А. За месяц.",
      "Б. За неделю.",
      "В. За день.",
      "Г. Когда уже выключили свет."
    ],
    correctAnswer: 3,
    comment: "Это называется управление временем по новогодней системе."
  },
  {
    title: "Офисный гороскоп",
    question: "Что ждёт человека, который в январе сказал «В этом году точно без стресса»?",
    answers: [
      "А. Спокойствие.",
      "Б. Гармония.",
      "В. Дзен.",
      "Г. Первое срочное совещание 3 января."
    ],
    correctAnswer: 3,
    comment: "Звёзды предупреждали. Просто календарь не читали."
  },
  {
    title: "Новогодний интеллект",
    question: "Что общего у Деда Мороза и хорошего руководителя?",
    answers: [
      "А. Оба появляются неожиданно.",
      "Б. Оба обещают подарки.",
      "В. Оба знают, кто плохо себя вёл.",
      "Г. Всё перечисленное."
    ],
    correctAnswer: 3,
    comment: "Служба внутреннего контроля уже выехала."
  },
  {
    title: "Предсказание",
    question: "Что обязательно произойдёт в новом году?",
    answers: [
      "А. Будет много планов.",
      "Б. Появятся новые задачи.",
      "В. Кто-то скажет «Давайте после праздников».",
      "Г. Всё перечисленное."
    ],
    correctAnswer: 3,
    comment: "Предсказание настолько точное, что даже календарь испугался."
  },
  {
    title: "Главный вопрос года",
    question: "Что на самом деле самое главное в Новом году?",
    answers: [
      "А. Деньги.",
      "Б. Успех.",
      "В. Здоровье.",
      "Г. Чтобы все были счастливы, здоровы, рядом и чтобы было поменьше рабочих чатов."
    ],
    correctAnswer: 3,
    comment: "Вот это правильный ответ! Пусть в новом году будет больше радости, путешествий, любви, денег и мира в наших домах!"
  }
];

// СОСТОЯНИЕ ИГРЫ

let currentQuestion = 0;
let score = 0;
let answered = false;

const $ = (id) => document.getElementById(id);

// ЗВУКОВЫЕ ЭФФЕКТЫ — генерируются Web Audio API, отдельные аудиофайлы не нужны.
let audioContext = null;

function getAudioContext() {
  const AudioContextClass = window.AudioContext || window.webkitAudioContext;
  if (!AudioContextClass) return null;
  try {
    if (!audioContext) audioContext = new AudioContextClass();
    return audioContext;
  } catch (error) {
    return null;
  }
}

function playTone(frequency, duration, startAt, waveform = "sine", volume = 0.12) {
  const ctx = getAudioContext();
  if (!ctx) return;
  // Некоторые браузеры создают AudioContext приостановленным.
  // Дожидаемся resume(), прежде чем планировать звук.
  if (ctx.state === "suspended") {
    ctx.resume().then(() => playTone(frequency, duration, startAt, waveform, volume)).catch(() => {});
    return;
  }
  const oscillator = ctx.createOscillator();
  const gain = ctx.createGain();
  const start = Math.max(ctx.currentTime, startAt || ctx.currentTime);
  oscillator.type = waveform;
  oscillator.frequency.setValueAtTime(frequency, start);
  gain.gain.setValueAtTime(0.0001, start);
  gain.gain.exponentialRampToValueAtTime(volume, start + 0.015);
  gain.gain.exponentialRampToValueAtTime(0.0001, start + duration);
  oscillator.connect(gain);
  gain.connect(ctx.destination);
  oscillator.start(start);
  oscillator.stop(start + duration + 0.03);
}

function playNotes(notes, spacing = 0.12, duration = 0.22, waveform = "sine", volume = 0.12) {
  const ctx = getAudioContext();
  if (!ctx) return;
  const start = ctx.currentTime + 0.015;
  notes.forEach((note, index) => playTone(note, duration, start + index * spacing, waveform, volume));
}

function playChoiceSound() {
  playNotes([740, 980], 0.045, 0.075, "triangle", 0.055);
}

function playCorrectSound() {
  playNotes([523.25, 659.25, 783.99, 1046.5], 0.105, 0.19, "sine", 0.11);
}

function playWrongSound() {
  const ctx = getAudioContext();
  if (!ctx) return;
  if (ctx.state === "suspended") {
    ctx.resume().then(() => playWrongSound()).catch(() => {});
    return;
  }
  const start = ctx.currentTime + 0.015;
  playTone(330, 0.18, start, "triangle", 0.10);
  playTone(247, 0.28, start + 0.16, "triangle", 0.095);
}

function playStartSound() {
  playNotes([523.25, 659.25, 783.99, 1046.5], 0.13, 0.25, "sine", 0.10);
}

function playFinalFanfare() {
  const ctx = getAudioContext();
  if (!ctx) return;
  if (ctx.state === "suspended") {
    ctx.resume().then(() => playFinalFanfare()).catch(() => {});
    return;
  }
  const start = ctx.currentTime + 0.03;
  const melody = [
    [523.25, 0.00], [659.25, 0.16], [783.99, 0.32],
    [1046.5, 0.52], [783.99, 0.78], [1046.5, 0.96],
    [1318.51, 1.18], [1567.98, 1.48], [1318.51, 1.82],
    [1567.98, 2.08], [2093.0, 2.38]
  ];
  melody.forEach(([note, offset]) => {
    playTone(note, 0.42, start + offset, "triangle", 0.105);
    playTone(note * 2, 0.30, start + offset, "sine", 0.025);
  });
  [523.25, 659.25, 783.99, 1046.5].forEach(note => {
    playTone(note, 1.15, start + 2.85, "sine", 0.075);
  });
}

// ПЕРЕКЛЮЧЕНИЕ ЭКРАНОВ

function showScreen(screenId) {
  document.querySelectorAll(".screen").forEach(screen => {
    screen.classList.remove("active");
  });

  $(screenId).classList.add("active");

  window.scrollTo({
    top: 0,
    behavior: "smooth"
  });
}

// ЗАПУСК ВИКТОРИНЫ

function startQuiz() {
  playStartSound();
  currentQuestion = 0;
  score = 0;
  answered = false;

  showScreen("quizScreen");
  renderQuestion();
}

// ОТОБРАЖЕНИЕ ВОПРОСА

function renderQuestion() {
  const question = questions[currentQuestion];

  answered = false;

  $("questionNumber").textContent =
    `ВОПРОС №${currentQuestion + 1}`;

  $("questionCategory").textContent = question.title;

  $("questionText").textContent = question.question;

  $("questionCounter").textContent =
    `ВОПРОС ${currentQuestion + 1} ИЗ ${questions.length}`;

  updateProgress();

  $("feedback").classList.add("hidden");
  $("nextButton").classList.add("hidden");

  $("nextButton").textContent =
    currentQuestion === questions.length - 1
      ? "УЗНАТЬ РЕЗУЛЬТАТ 🎉"
      : "СЛЕДУЮЩИЙ ВОПРОС →";

  const container = $("answersContainer");
  container.innerHTML = "";

  question.answers.forEach((answer, index) => {
    const button = document.createElement("button");

    button.type = "button";
    button.className = "answer-button";
    button.textContent = answer;

    button.addEventListener("click", () => {
      selectAnswer(index);
    });

    container.appendChild(button);
  });
}

// ОБНОВЛЕНИЕ ПРОГРЕССА

function updateProgress() {
  const progress =
    (currentQuestion / questions.length) * 100;

  $("progressBar").style.width = `${progress}%`;

  $("scoreCounter").textContent =
    `⭐ ${score} правильных`;
}

// ВЫБОР ОТВЕТА

function selectAnswer(index) {
  if (answered) return;

  answered = true;
  playChoiceSound();

  const question = questions[currentQuestion];
  const buttons = document.querySelectorAll(".answer-button");

  const isCorrect = index === question.correctAnswer;

  if (isCorrect) {
    score++;
    window.setTimeout(playCorrectSound, 110);
  } else {
    window.setTimeout(playWrongSound, 110);
  }

  // Блокируем все ответы и подсвечиваем результат.

  buttons.forEach((button, i) => {
    button.disabled = true;

    if (i === question.correctAnswer) {
      button.classList.add("correct");
    } else if (i === index) {
      button.classList.add("wrong");
    }
  });

  updateProgress();
  showFeedback(isCorrect, question.comment);
}

// ПОКАЗ КОММЕНТАРИЯ

function showFeedback(isCorrect, comment) {
  const feedback = $("feedback");

  $("feedbackTitle").textContent = isCorrect
    ? "🎉 ВЕРНО! ВЫ ПРОСТО ГЕНИЙ!"
    : "😂 НЕПРАВИЛЬНО! НО МЫ В ВАС ВЕРИМ!";

  $("feedbackComment").textContent = `«${comment}»`;

  feedback.classList.remove("hidden");
  $("nextButton").classList.remove("hidden");
}

// СЛЕДУЮЩИЙ ВОПРОС

function nextQuestion() {
  if (!answered) return;

  if (currentQuestion < questions.length - 1) {
    currentQuestion++;
    renderQuestion();
  } else {
    showFinalScreen();
  }
}

// ФИНАЛЬНЫЙ ЭКРАН

function showFinalScreen() {
  playFinalFanfare();
  $("finalScore").textContent = score;

  $("finalPercent").textContent =
    `${Math.round((score / questions.length) * 100)}%`;

  let message = "";

  if (score >= 18) {
    message =
      "🏆 НОВОГОДНИЙ ГЕНИЙ! Вы настолько умны, что даже Дед Мороз просит у вас совета!";
  } else if (score >= 14) {
    message =
      "🥂 МАСТЕР ПРАЗДНИЧНОГО ВЫЖИВАНИЯ! Ваш интеллект работает даже после третьего оливье!";
  } else if (score >= 10) {
    message =
      "🎄 УВЕРЕННЫЙ ПРАЗДНИЧНЫЙ СЕРЕДНЯЧОК! Главное — не количество правильных ответов, а количество мандаринов!";
  } else if (score >= 6) {
    message =
      "🍊 МАНДАРИНОВЫЙ ЭКСПЕРТ! Логику вы немного потеряли, зато праздник точно нашли!";
  } else {
    message =
      "🎅 ВАШ МОЗГ УЖЕ НА КАНИКУЛАХ! Не переживайте: Дед Мороз тоже не всегда знает правильный ответ!";
  }

  $("resultMessage").textContent = message;

  $("progressBar").style.width = "100%";

  showScreen("finalScreen");

  createConfetti();
}

// ПРАЗДНИЧНОЕ КОНФЕТТИ

function createConfetti() {
  const symbols = ["🎉", "✨", "🎄", "🎁", "❄️", "⭐", "🥂"];

  for (let i = 0; i < 55; i++) {
    const element = document.createElement("span");

    element.className = "confetti";
    element.textContent =
      symbols[Math.floor(Math.random() * symbols.length)];

    element.style.left = `${Math.random() * 100}%`;
    element.style.animationDelay = `${Math.random() * 2}s`;
    element.style.fontSize = `${14 + Math.random() * 18}px`;

    document.body.appendChild(element);

    element.addEventListener("animationend", () => {
      element.remove();
    });
  }
}

// ПОВТОРНАЯ ИГРА

function restartQuiz() {
  document.querySelectorAll(".confetti").forEach(element => {
    element.remove();
  });

  startQuiz();
}

// ПОДЕЛИТЬСЯ РЕЗУЛЬТАТОМ

async function shareResult() {
  const message =
    `Я прошёл викторину НОВОГОДНИЙ БЕСПРЕДЕЛ 2027 и набрал ${score} из 20! ` +
    `А ты рискнёшь проверить свой новогодний интеллект? 🎄🥂`;

  const shareData = {
    title: "НОВОГОДНИЙ БЕСПРЕДЕЛ 2027",
    text: message,
    url: window.location.href
  };

  try {
    if (navigator.share && navigator.canShare &&
        navigator.canShare(shareData)) {
      await navigator.share(shareData);
      return;
    }

    if (navigator.clipboard &&
        window.isSecureContext) {
      await navigator.clipboard.writeText(
        `${message}\n${window.location.href}`
      );

      $("shareButton").textContent = "✅ РЕЗУЛЬТАТ СКОПИРОВАН!";
      return;
    }

    // Резервный способ для старых браузеров.

    const textarea = document.createElement("textarea");

    textarea.value = `${message}\n${window.location.href}`;
    textarea.style.position = "fixed";
    textarea.style.opacity = "0";

    document.body.appendChild(textarea);
    textarea.select();

    const copied = document.execCommand("copy");

    textarea.remove();

    $("shareButton").textContent = copied
      ? "✅ РЕЗУЛЬТАТ СКОПИРОВАН!"
      : "Не удалось скопировать. Скопируйте текст вручную.";

  } catch (error) {
    if (error.name === "AbortError") return;

    $("shareButton").textContent =
      "Не удалось поделиться. Попробуйте ещё раз.";
  }
}

// НОВОГОДНИЙ СНЕГОПАД

function createSnow() {
  const container = $("snowContainer");

  // Ограничиваем количество снежинок на мобильных устройствах.

  const count = window.matchMedia(
    "(max-width: 600px)"
  ).matches ? 25 : 45;

  for (let i = 0; i < count; i++) {
    const snowflake = document.createElement("span");

    snowflake.className = "snowflake";
    snowflake.textContent = "❄";

    snowflake.style.left = `${Math.random() * 100}%`;
    snowflake.style.fontSize = `${8 + Math.random() * 12}px`;
    snowflake.style.animationDuration = `${6 + Math.random() * 10}s`;
    snowflake.style.animationDelay = `${Math.random() * 10}s`;

    container.appendChild(snowflake);
  }
}

// ПОДКЛЮЧЕНИЕ КНОПОК

$("startButton").addEventListener("click", startQuiz);

$("nextButton").addEventListener("click", nextQuestion);

$("restartButton").addEventListener("click", restartQuiz);

$("shareButton").addEventListener("click", shareResult);

// ЗАПУСК СНЕГОПАДА

createSnow();
