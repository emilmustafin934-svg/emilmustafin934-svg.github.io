const coil = document.querySelector(".coil");
for (let n = 0; n < 46; n++) {
  const t = n / 45;
  const loop = document.createElementNS("http://www.w3.org/2000/svg", "ellipse");
  const x = 48 + t * 144,
    y = 81 - 18 * t;
  loop.setAttribute("cx", x);
  loop.setAttribute("cy", y);
  loop.setAttribute("rx", 28 + 3 * Math.cos(2 * Math.PI * t));
  loop.setAttribute("ry", 60);
  loop.setAttribute("transform", "rotate(" + (35 - t * 190) + " " + x + " " + y + ")");
  coil.append(loop);
}

const toggle = document.querySelector("#toggle");
const menu = document.querySelector("#menu");
function showMenu(open) {
  toggle.setAttribute("aria-expanded", String(open));
  menu.classList.toggle("open", open);
}
toggle.onclick = () => showMenu(!menu.classList.contains("open"));
document.addEventListener("click", (e) => {
  if (!toggle.contains(e.target)) showMenu(false);
});
document.addEventListener("keydown", (e) => {
  if (e.key === "Escape" && menu.classList.contains("open")) {
    showMenu(false);
    toggle.focus();
  }
});
document.addEventListener("focusin", (e) => {
  if (!e.target.closest("header")) showMenu(false);
});

const projects = [
  {
    title: "От сообщения до замера кухни",
    record: "Сделка № 124",
    steps: [
      [
        "Заявка",
        "Новая заявка",
        "Клиент пишет вечером",
        "Магазин уже закрыт. Ассистент отвечает в чате, а CRM создаёт сделку и сохраняет переписку. Утром менеджер увидит запрос в очереди.",
        { Канал: "Чат на сайте", Время: "23:14", Запрос: "Кухня на 3 метра" },
      ],
      [
        "Уточнение",
        "Данные собраны",
        "Ассистент уточняет детали",
        "Клиент выбирает материал фасадов и планировку. Ассистент заносит ответы в карточку, чтобы замерщику не пришлось спрашивать об этом снова.",
        { Длина: "3 м", Фасады: "Матовые, МДФ", Планировка: "Прямая" },
      ],
      [
        "Запись",
        "Замер назначен",
        "Клиент выбирает время",
        "Ассистент проверяет календарь и предлагает свободные часы. После выбора он бронирует время, а замерщик получает адрес и параметры кухни.",
        { Выезд: "15 июня, 11:00", Замерщик: "Алексей", Напоминание: "За 2 часа" },
      ],
      [
        "Расчёт",
        "Смета готова",
        "Менеджер отправляет смету",
        "После замера менеджер проверяет расчёт и отправляет его клиенту. Если ответ не поступит за сутки, CRM напомнит уточнить решение.",
        { "Длина по замеру": "3,12 м", Смета: "Отправлена", Контроль: "Через 24 часа" },
      ],
    ],
  },
  {
    title: "Ремонт оборудования на выезде",
    record: "Обращение № 305",
    steps: [
      [
        "Заявка",
        "На проверке",
        "Диспетчер видит историю техники",
        "Клиент сообщает о неисправности. По серийному номеру система находит модель, дату продажи и условия гарантии.",
        { Оборудование: "Кофемашина", Проблема: "Нет подачи воды", Гарантия: "Действует" },
      ],
      [
        "Подбор",
        "Мастер найден",
        "Подбор мастера и деталей",
        "Система проверяет квалификацию мастеров и остатки на складе. Диспетчер подтверждает исполнителя и резервирует запчасть для выезда.",
        { Специализация: "Кофемашины", Мастер: "Анна", Помпа: "В резерве" },
      ],
      [
        "Выезд",
        "В календаре",
        "Время согласовано с клиентом",
        "Клиент получает подтверждение, а мастер — маршрут и историю обращения. При переносе время изменится и в календаре, и в карточке заказа.",
        { Визит: "18 июня, 14:00", Длительность: "1 час", Клиент: "Подтвердил" },
      ],
      [
        "Акт",
        "Завершено",
        "Отчёт готов после визита",
        "Мастер фиксирует замену детали и результат проверки. Система списывает запчасть, формирует акт и добавляет ремонт в историю оборудования.",
        { Работа: "Замена помпы", Проверка: "Вода поступает", Акт: "Сформирован" },
      ],
    ],
  },
  {
    title: "Из таблицы Excel в коммерческое предложение",
    record: "Заказ № 816",
    steps: [
      [
        "Файл",
        "Получен",
        "Заказчик присылает таблицу",
        "Система извлекает из файла позиции, артикулы и количество. Оригинал заказа остаётся в карточке клиента для сверки.",
        { Формат: "XLSX", Позиций: "48", "Пустых строк": "2" },
      ],
      [
        "Сверка",
        "Нужна проверка",
        "Товары сверяются с каталогом",
        "Система распознаёт артикулы и ищет аналоги по описанию. Менеджер видит строки, где есть несколько подходящих вариантов.",
        { "Найдено точно": "45 позиций", "Есть варианты": "3 позиции", Проверяет: "Менеджер" },
      ],
      [
        "Склад",
        "Согласовано",
        "Менеджер согласует замену",
        "После сверки система проверяет цены и доступное количество. Для недостающих товаров менеджер согласует с клиентом замену или срок поставки.",
        { "На складе": "46 позиций", "Под заказ": "2 позиции", "Срок поставки": "5 дней" },
      ],
      [
        "Предложение",
        "К отправке",
        "Предложение готово к проверке",
        "В документ попадают согласованные позиции, цены и сроки. Менеджер проверяет итог и отправляет предложение из CRM.",
        { Позиций: "48", Документ: "КП-816.pdf", Статус: "На утверждении" },
      ],
    ],
  },
];

const tabs = [...document.querySelectorAll(".choices button")];
const prev = document.querySelector(".prev");
const next = document.querySelector(".next");
const steps = document.querySelector(".steps");
let projectIndex = 0;
let stepIndex = 0;

function showStep(index) {
  const project = projects[projectIndex];
  stepIndex = index;
  const [, status, heading, body, fields] = project.steps[index];
  const number = String(index + 1).padStart(2, "0");
  document.querySelector(".counter").textContent = number + " / 0" + project.steps.length;
  document.querySelector("#step-number").textContent = "Этап " + number;
  document.querySelector(".explanation h4").textContent = heading;
  document.querySelector(".explanation p").textContent = body;
  document.querySelector("#state").textContent = status;
  document.querySelector("dl").replaceChildren(
    ...Object.entries(fields).flatMap(([label, value]) => {
      const dt = document.createElement("dt");
      const dd = document.createElement("dd");
      dt.textContent = label;
      dd.textContent = value;
      return [dt, dd];
    }),
  );
  [...steps.children].forEach((button, i) =>
    button.setAttribute("aria-current", i === index ? "step" : "false"),
  );
  prev.disabled = index === 0;
  next.querySelector("span").textContent = index === project.steps.length - 1 ? "Сначала" : "Далее";
}
function selectProject(index) {
  projectIndex = index;
  const project = projects[index];
  tabs.forEach((tab, i) => tab.setAttribute("aria-pressed", String(i === index)));
  document.querySelector("#demo-title").textContent = project.title;
  document.querySelector("#record").textContent = project.record;
  steps.replaceChildren(
    ...project.steps.map(([label], i) => {
      const button = document.createElement("button");
      button.textContent = label;
      button.onclick = () => showStep(i);
      return button;
    }),
  );
  showStep(0);
}
tabs.forEach((tab, i) => (tab.onclick = () => selectProject(i)));
prev.onclick = () => showStep(stepIndex - 1);
next.onclick = () => showStep((stepIndex + 1) % projects[projectIndex].steps.length);
selectProject(0);
