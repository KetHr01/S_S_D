document.body.innerHTML = `
  <header class="topbar">
    <button class="burger">☰</button>
    <span class="topbar-title">Розклад</span>
  </header>

  <main class="schedule">

    ${createDay("Понеділок", "09-03-2026", [
      lesson(2, "09:25", "Друга іноземна мова (польська)", "Для чого сортувати сміття? Диктант (ГР 2,3)", true),
      lesson(3, "10:20", "Фізична культура", "БЖД. ЗРВ на місці та в русі.", true),
      lesson(4, "11:15", "Навчаємося разом", "Ораторське мистецтво. Вправи для вдосконалення техніки читання.", true),
      lesson(5, "12:30", "Геометрія", "Площа паралелограма, трикутника.", true),
      lesson(6, "13:25", "Українська мова", "Урок мовленнєвого розвитку.", true),
      lesson(7, "14:20", "Українська література", "Михайло Коцюбинський.", true),
    ])}

    ${createDay("Вівторок", "10-03-2026", [
      lesson(2, "09:25", "Українська література", "Михайло Коцюбинський. Дорогою ціною.", true),
      lesson(3, "10:20", "Іноземна мова (англійська)", "Транспорт і подорожі.", true),
      lesson(4, "11:15", "Біологія", "Тварини. Риби й амфібії.", true),
      lesson(5, "12:30", "Друга іноземна мова (польська)", "Mianownik i biernik liczba mnoga", true),
      lesson(6, "13:25", "Українська мова", "Речення з відокремленими членами.", true),
      lesson(7, "14:20", "Алгебра", "Квадратні корені. Дійсні числа.", true),
    ])}

    ${createDay("Середа", "11-03-2026", [
      lesson(2, "09:25", "Фізика", "Лабораторна робота 4. Дослідження електричного кола.", true),
      lesson(3, "10:20", "Фізична культура", "БЖД. ЗРВ. Волейбол.", true),
      lesson(4, "11:15", "Історія: Україна і світ", "Українська козацька держава.", true),
      lesson(5, "12:30", "Іноземна мова (англійська)", "Читання і говоріння.", true),
      lesson(6, "13:25", "Фізика", "Лабораторна робота 5.", true),
      lesson(7, "14:20", "Біологія", "Особливості зовнішньої будови людини.", true),
    ])}

    ${createDay("Четвер", "12-03-2026", [
      lesson(2, "09:25", "Зарубіжна література", "Широта філософського змісту роману Дон Кіхот.", true),
      lesson(3, "10:20", "Мистецтво", "Класицизм: архітектура, скульптура, живопис.", true),
      lesson(4, "11:15", "Хімія", "Електролітична дисоціація кислот.", true),
      lesson(5, "12:30", "Алгебра", "Означення квадратного рівняння.", true),
      lesson(6, "13:25", "Іноземна мова (англійська)", "Розмова про життя у великому місті.", true),
      lesson(7, "14:20", "Інформатика", "Основи елементів розмітки тексту.", true),
    ])}

    ${createDay("П'ятниця", "13-03-2026", [
      lesson(2, "09:25", "Алгебра", "Розв'язування неповних квадратних рівнянь.", true),
      lesson(3, "10:20", "Географія", "Кримські гори.", true),
      lesson(4, "11:15", "Технології", "Технологічна послідовність виготовлення ключниці.", true),
      lesson(5, "12:30", "Інформатика", "Стилі CSS.", true),
      lesson(6, "13:25", "Алгебра", "Формула коренів квадратного рівняння.", true),
      lesson(7, "14:20", "Українська мова", "Відокремлені означення.", true),
    ])}

    ${createDay("Субота", "14-03-2026", [
      lesson(2, "09:25", "Фізика", "Розв'язування задач 5.", true),
      lesson(3, "10:20", "Фізична культура", "БЖД. ЗРВ. Волейбол: правила.", true),
      lesson(4, "11:15", "Історія: Україна і світ", "Міста та їхні спільноти.", true),
      lesson(5, "12:30", "Іноземна мова (англійська)", "Розмова про життя у великому місті.", true),
      lesson(6, "13:25", "Фізика", "Розв'язування задач 6.", true),
      lesson(7, "14:20", "Біологія", "Функціонування організму людини.", true),
    ], true)}

  </main>
`;

function createDay(name, date, lessonsHTML, isWeekend = false) {
  return `
    <section class="day-column">
      <div class="day-header">
        <div class="day-name ${isWeekend ? "weekend" : ""}">${name}</div>
        <div class="day-date ${isWeekend ? "weekend" : ""}">${date}</div>
      </div>

      <div class="day-lessons">
        ${lessonsHTML.join("")}
      </div>
    </section>
  `;
}

function lesson(num, time, subject, topic, hasHomework) {
  return `
    <div class="lesson-card">
      <div class="lesson-left">
        <div class="lesson-num">${num}</div>
        <div class="lesson-time">${time}</div>

        ${
          hasHomework
            ? `<button class="lesson-badge dz" data-subject="${subject}" data-topic="${topic}">
                ДЗ
              </button>`
            : ""
        }
      </div>

      <div class="lesson-content">
        <div class="lesson-subject">${subject}</div>
        <div class="lesson-topic">${topic}</div>
        <div class="lesson-status online">ОНЛАЙН</div>
      </div>
    </div>
  `;
}

/* Клік по ДЗ */
document.addEventListener("click", (event) => {
  if (event.target.classList.contains("dz")) {
    const subject = event.target.dataset.subject;
    const topic = event.target.dataset.topic;

    alert(`Домашнє завдання\n\nПредмет: ${subject}\nТема: ${topic}`);
  }
});