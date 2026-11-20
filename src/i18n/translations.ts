/**
 * All interface text for the site, in Ukrainian (default) and English.
 * Menu dishes, gallery captions and contact details live in src/data/site.ts.
 */

export const LANGUAGES = ["uk", "en"] as const;
export type Language = (typeof LANGUAGES)[number];
export const DEFAULT_LANGUAGE: Language = "uk";

const uk = {
  meta: {
    skipToContent: "Перейти до вмісту",
  },
  nav: {
    about: "Про нас",
    menu: "Меню",
    gallery: "Галерея",
    features: "Переваги",
    reservation: "Бронювання",
    contacts: "Контакти",
    book: "Забронювати",
    openMenu: "Відкрити меню",
    closeMenu: "Закрити меню",
    language: "Мова сайту",
    home: "VERANDA — на початок сторінки",
  },
  hero: {
    eyebrow: "Ресторан у серці Вінниці",
    titleLine1: "Смак, що",
    titleLine2: "збирає разом",
    description:
      "Сучасна українська кухня, сезонні продукти від місцевих фермерів і тепла атмосфера літньої веранди — у будь-яку пору року.",
    cta: "Забронювати столик",
    secondary: "Переглянути меню",
    scroll: "Гортайте",
    stats: [
      { value: "2014", label: "рік відкриття" },
      { value: "60+", label: "страв у меню" },
      { value: "4.9", label: "оцінка гостей" },
    ],
  },
  about: {
    eyebrow: "Про ресторан",
    title: "Історія, що почалася з веранди",
    lead: "VERANDA народилася з простої ідеї: створити місце, куди хочеться повертатися, як до друзів на літню вечерю.",
    paragraph1:
      "Ми відкрилися у 2014 році в старовинному будинку на тихій вінницькій вулиці. Відтоді наша кухня зберігає повагу до українських традицій, але говорить сучасною мовою — легкою, сезонною та чесною.",
    paragraph2:
      "Шеф-кухар щодня працює з продуктами від подільських фермерів, а меню змінюється разом із порами року. Тут не поспішають: кожна страва — це запрошення сповільнитися й насолодитися моментом.",
    chefName: "Андрій Марченко",
    chefRole: "шеф-кухар VERANDA",
    quote: "«Найкраща страва — та, яку хочеться розділити з близькими»",
    badge: "років гостинності",
  },
  menu: {
    eyebrow: "Наше меню",
    title: "Сезонні страви з подільським характером",
    description:
      "Невелика добірка улюблених страв наших гостей. Повне меню оновлюється кожного сезону.",
    categories: {
      all: "Усі страви",
      starters: "Закуски та перші",
      mains: "Основні страви",
      desserts: "Десерти",
    },
    currency: "грн",
    weightUnit: "г",
    chefsChoice: "Вибір шефа",
    note: "Меню та ціни демонстраційні. Повідомте офіціанта про алергії — ми адаптуємо страву.",
    cta: "Забронювати дегустацію",
  },
  gallery: {
    eyebrow: "Галерея",
    title: "Атмосфера, яку хочеться запам'ятати",
    description: "Натисніть на фото, щоб переглянути його у збільшеному вигляді.",
    open: "Відкрити фото",
    close: "Закрити перегляд",
    previous: "Попереднє фото",
    next: "Наступне фото",
    counter: "з",
  },
  features: {
    eyebrow: "Чому VERANDA",
    title: "Деталі, з яких складається особливий вечір",
    items: [
      {
        title: "Якісні продукти",
        text: "Овочі, м'ясо та сири — від перевірених фермерів Поділля. Хліб випікаємо щоранку власноруч.",
      },
      {
        title: "Затишна атмосфера",
        text: "Тепле світло, живі квіти, м'яка музика та літня тераса з виглядом на сад.",
      },
      {
        title: "Професійна команда",
        text: "Шеф-кухар, сомельє та уважні офіціанти, які пам'ятають ваші вподобання.",
      },
      {
        title: "Винна карта",
        text: "Понад 80 позицій: від українських крафтових виноробень до класики Європи.",
      },
    ],
  },
  reservation: {
    eyebrow: "Бронювання",
    title: "Зарезервуйте свій столик",
    description:
      "Заповніть форму — і ми зателефонуємо, щоб підтвердити бронювання. Для компаній понад 10 гостей зателефонуйте нам напряму.",
    hoursTitle: "Години роботи",
    phoneTitle: "Телефон для бронювання",
    fields: {
      name: "Ваше ім'я",
      namePlaceholder: "Олена Коваль",
      phone: "Номер телефону",
      phonePlaceholder: "+38 (0__) ___ __ __",
      date: "Дата",
      time: "Час",
      timePlaceholder: "Оберіть час",
      guests: "Кількість гостей",
      guestsPlaceholder: "Оберіть",
      guestsOption: "гостей",
      guestOne: "гість",
      guestFew: "гості",
      comment: "Побажання",
      commentPlaceholder: "Святкова подія, дитяче крісло, столик на терасі…",
      optional: "необов'язково",
    },
    required: "Обов'язкове поле",
    submit: "Надіслати заявку",
    submitting: "Надсилаємо…",
    errors: {
      nameRequired: "Вкажіть, будь ласка, ваше ім'я",
      nameTooShort: "Ім'я має містити щонайменше 2 літери",
      nameTooLong: "Ім'я занадто довге",
      nameInvalid: "Ім'я може містити лише українські або латинські літери, пробіли, дефіси та апострофи",
      phoneRequired: "Вкажіть номер телефону",
      phoneChars: "Номер може містити лише цифри, «+» на початку, пробіли, дужки та дефіси",
      phoneInvalid: "Невірний номер. Приклад: +380 67 123 45 67, 067 123 45 67 або міжнародний з кодом країни",
      dateRequired: "Оберіть дату візиту",
      dateInvalid: "Некоректна дата",
      datePast: "Дата не може бути в минулому",
      dateTooFar: "Бронювання доступне не більше ніж на 90 днів наперед",
      timeRequired: "Оберіть час",
      timeInvalid: "Оберіть час зі списку",
      guestsRequired: "Оберіть кількість гостей",
      guestsInvalid: "Від 1 до 10 гостей",
      commentTooLong: "Побажання — до 500 символів",
    },
    formError: "Будь ласка, виправте позначені поля",
    success: {
      title: "Дякуємо! Заявку надіслано",
      text: "Це демонстраційна заявка — справжнє бронювання не створено. У робочій версії сайту адміністратор зателефонує вам для підтвердження.",
      summary: "Деталі заявки",
      again: "Нова заявка",
    },
  },
  contacts: {
    eyebrow: "Контакти",
    title: "Чекаємо на вас у Вінниці",
    address: "Адреса",
    phone: "Телефон",
    email: "Пошта",
    hours: "Графік роботи",
    route: "Прокласти маршрут",
    mapTitle: "Карта розташування ресторану VERANDA у Вінниці",
    parking: "Безкоштовна парковка для гостей у дворі",
  },
  footer: {
    tagline: "Сучасна українська кухня та тепла атмосфера у самому центрі Вінниці.",
    navigation: "Навігація",
    contacts: "Контакти",
    social: "Ми в соцмережах",
    rights: "Усі права захищено.",
    demo: "Демонстраційний сайт вигаданого ресторану.",
    toTop: "Нагору",
  },
};

export type Dictionary = typeof uk;

const en: Dictionary = {
  meta: {
    skipToContent: "Skip to content",
  },
  nav: {
    about: "About",
    menu: "Menu",
    gallery: "Gallery",
    features: "Why us",
    reservation: "Reservations",
    contacts: "Contacts",
    book: "Book a table",
    openMenu: "Open menu",
    closeMenu: "Close menu",
    language: "Site language",
    home: "VERANDA — back to top",
  },
  hero: {
    eyebrow: "A restaurant in the heart of Vinnytsia",
    titleLine1: "Flavours that",
    titleLine2: "bring us together",
    description:
      "Modern Ukrainian cuisine, seasonal produce from local farmers and the warm mood of a summer veranda — all year round.",
    cta: "Book a table",
    secondary: "View the menu",
    scroll: "Scroll",
    stats: [
      { value: "2014", label: "year we opened" },
      { value: "60+", label: "dishes on the menu" },
      { value: "4.9", label: "guest rating" },
    ],
  },
  about: {
    eyebrow: "About the restaurant",
    title: "A story that began on a veranda",
    lead: "VERANDA was born from a simple idea: a place you want to return to, like a summer dinner at a friend's house.",
    paragraph1:
      "We opened in 2014 in a historic house on a quiet street in Vinnytsia. Ever since, our kitchen has honoured Ukrainian traditions while speaking a modern language — light, seasonal and honest.",
    paragraph2:
      "Our head chef works daily with produce from Podillia farmers, and the menu changes with the seasons. Nobody rushes here: every dish is an invitation to slow down and savour the moment.",
    chefName: "Andrii Marchenko",
    chefRole: "head chef at VERANDA",
    quote: "“The best dish is the one you want to share with the people you love”",
    badge: "years of hospitality",
  },
  menu: {
    eyebrow: "Our menu",
    title: "Seasonal dishes with Podillia character",
    description:
      "A small selection of our guests' favourites. The full menu is renewed every season.",
    categories: {
      all: "All dishes",
      starters: "Starters & soups",
      mains: "Main courses",
      desserts: "Desserts",
    },
    currency: "UAH",
    weightUnit: "g",
    chefsChoice: "Chef's choice",
    note: "Menu and prices are for demonstration. Let your waiter know about allergies — we'll adapt the dish.",
    cta: "Book a tasting",
  },
  gallery: {
    eyebrow: "Gallery",
    title: "An atmosphere worth remembering",
    description: "Tap any photo to view it full size.",
    open: "Open photo",
    close: "Close viewer",
    previous: "Previous photo",
    next: "Next photo",
    counter: "of",
  },
  features: {
    eyebrow: "Why VERANDA",
    title: "The details that make an evening special",
    items: [
      {
        title: "Quality produce",
        text: "Vegetables, meat and cheese from trusted Podillia farmers. We bake our own bread every morning.",
      },
      {
        title: "Cosy atmosphere",
        text: "Warm light, fresh flowers, soft music and a summer terrace overlooking the garden.",
      },
      {
        title: "Professional team",
        text: "A head chef, a sommelier and attentive waiters who remember what you like.",
      },
      {
        title: "Wine list",
        text: "Over 80 wines: from Ukrainian craft wineries to European classics.",
      },
    ],
  },
  reservation: {
    eyebrow: "Reservations",
    title: "Reserve your table",
    description:
      "Fill in the form and we'll call you to confirm your booking. For groups of more than 10 guests, please call us directly.",
    hoursTitle: "Opening hours",
    phoneTitle: "Reservations phone",
    fields: {
      name: "Your name",
      namePlaceholder: "Olena Koval",
      phone: "Phone number",
      phonePlaceholder: "+38 (0__) ___ __ __",
      date: "Date",
      time: "Time",
      timePlaceholder: "Choose a time",
      guests: "Number of guests",
      guestsPlaceholder: "Choose",
      guestsOption: "guests",
      guestOne: "guest",
      guestFew: "guests",
      comment: "Special requests",
      commentPlaceholder: "Celebration, high chair, a table on the terrace…",
      optional: "optional",
    },
    required: "Required field",
    submit: "Send request",
    submitting: "Sending…",
    errors: {
      nameRequired: "Please enter your name",
      nameTooShort: "Name must have at least 2 letters",
      nameTooLong: "Name is too long",
      nameInvalid: "Name can contain only Ukrainian or Latin letters, spaces, hyphens and apostrophes",
      phoneRequired: "Please enter your phone number",
      phoneChars: "Use only digits, a leading “+”, spaces, brackets and hyphens",
      phoneInvalid: "Invalid number. Example: +380 67 123 45 67, 067 123 45 67 or an international number with country code",
      dateRequired: "Choose the date of your visit",
      dateInvalid: "Invalid date",
      datePast: "The date can't be in the past",
      dateTooFar: "Bookings are available up to 90 days ahead",
      timeRequired: "Choose a time",
      timeInvalid: "Choose a time from the list",
      guestsRequired: "Choose the number of guests",
      guestsInvalid: "From 1 to 10 guests",
      commentTooLong: "Requests can be up to 500 characters",
    },
    formError: "Please correct the highlighted fields",
    success: {
      title: "Thank you! Your request has been sent",
      text: "This is a demo request — no real booking was made. On the live site, our host would call you to confirm.",
      summary: "Request details",
      again: "New request",
    },
  },
  contacts: {
    eyebrow: "Contacts",
    title: "We look forward to seeing you in Vinnytsia",
    address: "Address",
    phone: "Phone",
    email: "Email",
    hours: "Opening hours",
    route: "Get directions",
    mapTitle: "Map showing VERANDA restaurant in Vinnytsia",
    parking: "Free guest parking in the courtyard",
  },
  footer: {
    tagline: "Modern Ukrainian cuisine and a warm atmosphere in the very centre of Vinnytsia.",
    navigation: "Navigation",
    contacts: "Contacts",
    social: "Follow us",
    rights: "All rights reserved.",
    demo: "A demo website for a fictional restaurant.",
    toTop: "Back to top",
  },
};

export const translations: Record<Language, Dictionary> = { uk, en };

export function isLanguage(value: unknown): value is Language {
  return typeof value === "string" && (LANGUAGES as readonly string[]).includes(value);
}
