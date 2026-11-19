/**
 * Demo content for VERANDA — replace contact details, dishes and photos here.
 * Every visible text has a Ukrainian (uk) and English (en) version.
 */
import type { Localized } from "@/i18n/LanguageProvider";

import heroInterior from "@/assets/hero-interior.jpg";
import aboutChef from "@/assets/about-chef.jpg";
import dishBorscht from "@/assets/dish-borscht.jpg";
import dishVarenyky from "@/assets/dish-varenyky.jpg";
import dishDuck from "@/assets/dish-duck.jpg";
import dishTrout from "@/assets/dish-trout.jpg";
import dishSalad from "@/assets/dish-salad.jpg";
import dishDessert from "@/assets/dish-dessert.jpg";
import galleryTerrace from "@/assets/gallery-terrace.jpg";
import galleryBar from "@/assets/gallery-bar.jpg";
import galleryTable from "@/assets/gallery-table.jpg";
import galleryHall from "@/assets/gallery-hall.jpg";

export const images = { heroInterior, aboutChef };

export const contact = {
  address: {
    uk: "вул. Соборна, 25, Вінниця, 21050",
    en: "25 Soborna St, Vinnytsia, 21050, Ukraine",
  } satisfies Localized,
  phoneDisplay: "+38 (067) 000 00 00",
  phoneHref: "tel:+380670000000",
  email: "hello@veranda-vinnytsia.ua",
  mapEmbedUrl:
    "https://www.openstreetmap.org/export/embed.html?bbox=28.4560%2C49.2280%2C28.4800%2C49.2380&layer=mapnik&marker=49.2331%2C28.4682",
  directionsUrl: "https://www.google.com/maps/search/?api=1&query=Vinnytsia%2C+Soborna+25",
  social: [
    { id: "instagram", label: "Instagram", href: "https://instagram.com/" },
    { id: "facebook", label: "Facebook", href: "https://facebook.com/" },
    { id: "telegram", label: "Telegram", href: "https://t.me/" },
  ] as const,
};

export const openingHours: { days: Localized; hours: string }[] = [
  { days: { uk: "Понеділок – Четвер", en: "Monday – Thursday" }, hours: "12:00 – 23:00" },
  { days: { uk: "П'ятниця – Субота", en: "Friday – Saturday" }, hours: "12:00 – 00:00" },
  { days: { uk: "Неділя", en: "Sunday" }, hours: "11:00 – 22:00" },
];

export type MenuCategory = "starters" | "mains" | "desserts";

export interface Dish {
  id: string;
  category: MenuCategory;
  image: string;
  price: number;
  weight: string;
  chefsChoice?: boolean;
  name: Localized;
  description: Localized;
}

export const dishes: Dish[] = [
  {
    id: "borscht",
    category: "starters",
    image: dishBorscht,
    price: 245,
    weight: "350",
    chefsChoice: true,
    name: { uk: "Борщ із запеченого буряка", en: "Roasted beetroot borscht" },
    description: {
      uk: "Насичений борщ на кістковому бульйоні, домашня сметана та часникові пампушки.",
      en: "Rich bone-broth borscht with house sour cream and garlic pampushky buns.",
    },
  },
  {
    id: "salad",
    category: "starters",
    image: dishSalad,
    price: 285,
    weight: "220",
    name: { uk: "Салат з печеним буряком", en: "Roasted beetroot salad" },
    description: {
      uk: "Збитий козячий сир, карамелізовані волоські горіхи, мікрозелень і липовий мед.",
      en: "Whipped goat cheese, caramelised walnuts, microgreens and linden honey.",
    },
  },
  {
    id: "varenyky",
    category: "mains",
    image: dishVarenyky,
    price: 265,
    weight: "280",
    name: { uk: "Вареники з картоплею та грибами", en: "Potato & mushroom varenyky" },
    description: {
      uk: "Ліплені вручну, з білими грибами, хрусткою цибулею та коричневим маслом.",
      en: "Hand-made, with porcini, crispy shallots and brown butter.",
    },
  },
  {
    id: "duck",
    category: "mains",
    image: dishDuck,
    price: 520,
    weight: "310",
    chefsChoice: true,
    name: { uk: "Качина грудка з вишнею", en: "Duck breast with cherries" },
    description: {
      uk: "Вишневий соус, запечена груша та ніжне пюре з селери.",
      en: "Cherry sauce, baked pear and silky celeriac purée.",
    },
  },
  {
    id: "trout",
    category: "mains",
    image: dishTrout,
    price: 465,
    weight: "290",
    name: { uk: "Форель на грилі", en: "Grilled trout" },
    description: {
      uk: "Карпатська форель із хрусткою шкіркою, соус бер-блан і молода спаржа.",
      en: "Carpathian trout with crispy skin, beurre blanc and young asparagus.",
    },
  },
  {
    id: "dessert",
    category: "desserts",
    image: dishDessert,
    price: 195,
    weight: "160",
    name: { uk: "Горіховий торт VERANDA", en: "VERANDA hazelnut cake" },
    description: {
      uk: "Безе з фундуком, вершковий крем, солона карамель і свіжі ягоди.",
      en: "Hazelnut meringue, vanilla cream, salted caramel and fresh berries.",
    },
  },
];

export interface GalleryImage {
  id: string;
  src: string;
  alt: Localized;
  /** Layout hint for the masonry-style grid. */
  shape: "wide" | "tall" | "square";
}

export const gallery: GalleryImage[] = [
  {
    id: "hall",
    src: heroInterior,
    shape: "wide",
    alt: { uk: "Головна зала з арковими вікнами", en: "Main dining room with arched windows" },
  },
  {
    id: "bar",
    src: galleryBar,
    shape: "tall",
    alt: { uk: "Винний бар увечері", en: "The wine bar in the evening" },
  },
  {
    id: "terrace",
    src: galleryTerrace,
    shape: "square",
    alt: { uk: "Літня тераса на заході сонця", en: "Summer terrace at sunset" },
  },
  {
    id: "table",
    src: galleryTable,
    shape: "tall",
    alt: { uk: "Сервірування столу зі свічкою", en: "Candle-lit table setting" },
  },
  {
    id: "duck",
    src: dishDuck,
    shape: "square",
    alt: { uk: "Качина грудка з вишневим соусом", en: "Duck breast with cherry sauce" },
  },
  {
    id: "chef",
    src: aboutChef,
    shape: "square",
    alt: { uk: "Шеф-кухар подає страву", en: "The chef plating a dish" },
  },
  {
    id: "private",
    src: galleryHall,
    shape: "wide",
    alt: { uk: "Банкетна зала для свят", en: "Private dining room for celebrations" },
  },
  {
    id: "dessert",
    src: dishDessert,
    shape: "square",
    alt: { uk: "Горіховий торт з ягодами", en: "Hazelnut cake with berries" },
  },
];

/** Booking time slots offered in the reservation form. */
export const timeSlots: string[] = Array.from({ length: 21 }, (_, i) => {
  const minutes = 12 * 60 + i * 30;
  const h = String(Math.floor(minutes / 60)).padStart(2, "0");
  const m = String(minutes % 60).padStart(2, "0");
  return `${h}:${m}`;
});
