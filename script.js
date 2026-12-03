// Викторина и галерея. Скрипт подключён с defer, DOM уже готов.
const $ = id => document.getElementById(id);

// ---------- УВЕЛИЧЕНИЕ ФОТО ----------
const lightbox = $('lightbox');
const lightboxImg = $('lightboxImg');

document.querySelector('.gallery-grid').addEventListener('click', e => {
  const img = e.target.closest('img');
  if (!img || !img.complete || img.naturalWidth === 0) return;
  lightboxImg.src = img.src;
  lightboxImg.alt = img.alt;
  lightbox.classList.add('open');
});

const closeLightbox = () => lightbox.classList.remove('open');
lightbox.addEventListener('click', closeLightbox);
document.addEventListener('keydown', e => {
  if (e.key === 'Escape') closeLightbox();
});

// ---------- ВИКТОРИНА ----------
const questions = [
  {
    cat: 'МУЗЕЙ',
    q: 'В каком году открылся Политехнический музей Узбекистана?',
    a: ['2005', '2010', '2015', '2020'],
    c: 2,
    why: 'Музей открылся в Ташкенте в ноябре 2015 года.'
  },
  {
    cat: 'МУЗЕЙ',
    q: 'В каком городе находится музей?',
    a: ['Самарканд', 'Ташкент', 'Бухара', 'Нукус'],
    c: 1,
    why: 'Музей расположен в столице Узбекистана — Ташкенте.'
  },
  {
    cat: 'МУЗЕЙ',
    q: 'Сколько этажей указано в описании музея?',
    a: ['Один', 'Два', 'Три', 'Пять'],
    c: 1,
    why: 'В описании выделены два этажа.'
  },
  {
    cat: 'МУЗЕЙ',
    q: 'Какая организация выступила инициатором создания музея?',
    a: ['УзАвтосаноат', 'Узбекистон темир йуллари', 'NASA', 'UNESCO'],
    c: 0,
    why: 'Музей создан по инициативе АК «УзАвтосаноат».'
  },
  {
    cat: 'ИСТОРИЯ',
    q: 'Какое изобретение стало важным этапом в развитии транспорта?',
    a: ['Телефон', 'Колесо', 'Телевизор', 'Радио'],
    c: 1,
    why: 'Колесо позволило создавать повозки и перевозить грузы легче.'
  },
  {
    cat: 'ИСТОРИЯ',
    q: 'С каким именем связан Ford Model T?',
    a: ['Генри Форд', 'Никола Тесла', 'Александр Белл', 'Карл Бенц'],
    c: 0,
    why: 'Генри Форд связан с массовым производством Model T.'
  },
  {
    cat: 'ИСТОРИЯ',
    q: 'Что изменил конвейерный подход в автомобилестроении?',
    a: [
      'Сделал производство массовым',
      'Убрал двигатель',
      'Заменил колёса',
      'Отменил сборку'
    ],
    c: 0,
    why: 'Конвейер ускорил выпуск и помог сделать автомобили доступнее.'
  },
  {
    cat: 'ИСТОРИЯ',
    q: 'Какие тракторы упоминаются в историческом разделе?',
    a: [
      'Фордзон и Универсал',
      'Т-34 и Абрамс',
      'Беларус и Кировец',
      'Только современные тракторы'
    ],
    c: 0,
    why: 'В описании названы «Фордзон» и «Универсал».'
  },
  {
    cat: 'АВТОМОБИЛИ',
    q: 'Какой автомобиль представлен как миллионный в экспозиции?',
    a: ['Tico', 'Lacetti', 'Matiz', 'Orlando'],
    c: 1,
    why: 'В описании указан миллионный автомобиль — Lacetti.'
  },
  {
    cat: 'АВТОМОБИЛИ',
    q: 'Какой автомобиль можно увидеть разобранным на детали?',
    a: ['Spark', 'Чайка', 'Volkswagen Beetle', 'Ford Model T'],
    c: 0,
    why: 'В экспозиции упоминается Spark, разобранный на детали.'
  },
  {
    cat: 'АВТОМОБИЛИ',
    q: 'Что показывают макеты заводов?',
    a: [
      'Организацию производства',
      'Планеты',
      'Строение клетки',
      'Погодные явления'
    ],
    c: 0,
    why: 'Макеты помогают представить производственные площадки автопрома.'
  },
  {
    cat: 'НАУКА',
    q: 'На каком этаже находится интерактивный практикум?',
    a: ['В подвале', 'На первом', 'На втором', 'На крыше'],
    c: 2,
    why: 'Интерактивный практикум расположен на втором этаже.'
  },
  {
    cat: 'НАУКА',
    q: 'Какой экспонат связан с электрическими разрядами?',
    a: ['Катушка Тесла', 'Зеркальный лабиринт', 'Сухой бассейн', 'Макет завода'],
    c: 0,
    why: 'Катушка Тесла демонстрирует высоковольтные электрические разряды.'
  },
  {
    cat: 'НАУКА',
    q: 'Что изучают с помощью зеркального лабиринта?',
    a: ['Отражение света', 'Рост растений', 'Звук двигателя', 'Магнитные полюса'],
    c: 0,
    why: 'Зеркала отражают свет и создают множество изображений.'
  },
  {
    cat: 'НАУКА',
    q: 'Какие элементы объединяет робот?',
    a: [
      'Механику, электронику и программу',
      'Только бумагу',
      'Только двигатель',
      'Только колёса'
    ],
    c: 0,
    why: 'Робототехника соединяет механические части, электронику и программное управление.'
  },
  {
    cat: 'НАУКА',
    q: 'Что такое механика?',
    a: [
      'Раздел физики о движении и взаимодействии тел',
      'Наука о языках',
      'Изучение растений',
      'Раздел географии'
    ],
    c: 0,
    why: 'Механика изучает движение тел и силы, действующие на них.'
  },
  {
    cat: 'KIDS LAND',
    q: 'Для кого предназначена зона Kids Land?',
    a: [
      'Для маленьких посетителей',
      'Только для водителей',
      'Для сотрудников завода',
      'Для пилотов'
    ],
    c: 0,
    why: 'Kids Land — игровая и развивающая зона для детей.'
  },
  {
    cat: 'KIDS LAND',
    q: 'Что находится в Kids Land согласно описанию?',
    a: [
      'Сухой бассейн с шариками',
      'Авиационный симулятор',
      'Бассейн для плавания',
      'Кинотеатр IMAX'
    ],
    c: 0,
    why: 'В описании упоминается сухой бассейн с шариками.'
  },
  {
    cat: 'ПОСЕЩЕНИЕ',
    q: 'На какой улице находится музей согласно проекту?',
    a: ['Навои', 'Амира Темура', 'Шота Руставели', 'Бунёдкор'],
    c: 1,
    why: 'В проекте указан адрес: улица Амира Темура, 13.'
  },
  {
    cat: 'ИТОГ',
    q: 'Какие две большие темы объединяет музей?',
    a: [
      'Автомобильная история и наука',
      'Музыка и живопись',
      'Спорт и кулинария',
      'Мода и кино'
    ],
    c: 0,
    why: 'Музей объединяет историю транспорта и интерактивные научные экспонаты.'
  }
];

let current = 0;
let score = 0;
let answered = false;
let finished = false;

const pad = n => String(n).padStart(2, '0');

function shuffle(arr) {
  for (let i = arr.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [arr[i], arr[j]] = [arr[j], arr[i]];
  }
  return arr;
}

function setNext(label, arrow, disabled) {
  $('nextLabel').textContent = label;
  $('nextArrow').textContent = arrow;
  $('nextQuestion').disabled = disabled;
}

function renderQuestion() {
  answered = false;
  finished = false;
  const item = questions[current];
  const total = questions.length;

  $('questionNumber').textContent = `ВОПРОС ${pad(current + 1)} · ${item.cat}`;
  $('questionCounter').textContent = `${pad(current + 1)} / ${total}`;
  $('progressText').textContent = `СЧЁТ: ${score}`;
  $('questionText').textContent = item.q;
  $('progressBar').style.width = `${current / total * 100}%`;
  $('feedback').textContent = '';
  $('feedback').className = 'quiz-feedback';

  setNext(current === total - 1 ? 'ПОСМОТРЕТЬ РЕЗУЛЬТАТ' : 'СЛЕДУЮЩИЙ ВОПРОС', '→', true);

  // Перемешиваем варианты, чтобы правильный ответ не стоял всегда первым
  const order = shuffle(item.a.map((_, i) => i));
  const box = $('answers');
  box.textContent = '';

  order.forEach((origIndex, pos) => {
    const btn = document.createElement('button');
    btn.type = 'button';
    btn.className = 'answer';
    btn.dataset.i = origIndex;
    btn.innerHTML = '<span class="answer-letter"></span><span></span>';
    btn.firstChild.textContent = String.fromCharCode(65 + pos);
    btn.lastChild.textContent = item.a[origIndex];
    box.appendChild(btn);
  });
}

// Один обработчик на весь список ответов
$('answers').addEventListener('click', e => {
  const btn = e.target.closest('.answer');
  if (!btn || answered || finished) return;
  answered = true;

  const item = questions[current];
  const chosen = Number(btn.dataset.i);
  const ok = chosen === item.c;

  $('answers').querySelectorAll('.answer').forEach(b => {
    b.disabled = true;
    if (Number(b.dataset.i) === item.c) b.classList.add('correct');
  });

  if (ok) {
    score++;
    $('feedback').textContent = `Верно! ${item.why}`;
    $('feedback').className = 'quiz-feedback ok';
  } else {
    btn.classList.add('wrong');
    $('feedback').textContent = `Не совсем. Правильный ответ: ${item.a[item.c]}. ${item.why}`;
    $('feedback').className = 'quiz-feedback bad';
  }

  $('progressText').textContent = `СЧЁТ: ${score}`;
  $('progressBar').style.width = `${(current + 1) / questions.length * 100}%`;
  $('nextQuestion').disabled = false;
});

function showResult() {
  finished = true;
  const total = questions.length;
  const percent = Math.round(score / total * 100);

  let message;
  if (percent >= 85) message = 'Отличный результат! Ты настоящий исследователь техники.';
  else if (percent >= 60) message = 'Хорошая работа! Ты уже многое знаешь о музее.';
  else if (percent >= 35) message = 'Неплохо! Пройдись по экспозиции и попробуй ещё раз.';
  else message = 'Это только начало. Изучи разделы сайта и проверь себя снова.';

  $('questionNumber').textContent = 'ТЕСТ ЗАВЕРШЁН';
  $('questionCounter').textContent = 'РЕЗУЛЬТАТ';
  $('progressText').textContent = `СЧЁТ: ${score}`;
  $('questionText').textContent = `${score} из ${total} баллов`;
  $('progressBar').style.width = '100%';

  const box = $('answers');
  box.textContent = '';
  const p1 = document.createElement('p');
  p1.className = 'result-message';
  p1.textContent = message;
  const p2 = document.createElement('p');
  p2.className = 'result-percent';
  p2.textContent = `${percent}% правильных ответов`;
  box.append(p1, p2);

  $('feedback').textContent = '';
  $('feedback').className = 'quiz-feedback';
  setNext('ПРОЙТИ ЕЩЁ РАЗ', '↻', false);
}

$('nextQuestion').addEventListener('click', () => {
  if (finished) {
    current = 0;
    score = 0;
    renderQuestion();
  } else if (answered) {
    if (current < questions.length - 1) {
      current++;
      renderQuestion();
    } else {
      showResult();
    }
  }
});

renderQuestion();