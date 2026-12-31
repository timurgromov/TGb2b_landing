export const siteMeta = {
  title: 'Ведущий на корпоратив в Москве — Тимур Громов',
  description:
    'Ведущий на корпоратив в Москве — Тимур Громов. 15+ лет опыта. Спокойный, интеллигентный формат без пошлости. Ведущий + DJ + звук — под ключ.',
  shortDescription: '15+ лет опыта. Интеллигентный формат. Без пошлости и кринжа. Ведущий + DJ + звук.',
  url: 'https://corp.timurgromov.ru/',
  ogImage: 'https://corp.timurgromov.ru/assets/og_og.jpg?v=4',
  themeColor: '#0c0f14'
};

export const contact = {
  name: 'Тимур Громов',
  phoneHuman: '+7 (925) 390-07-72',
  phoneHref: 'tel:+79253900772',
  phoneSchema: '+7-925-390-07-72',
  email: 'timurgromov.showman@gmail.com',
  whatsappUrl:
    'https://wa.me/79253900772?text=%D0%97%D0%B4%D1%80%D0%B0%D0%B2%D1%81%D1%82%D0%B2%D1%83%D0%B9%D1%82%D0%B5%2C%20%D1%85%D0%BE%D1%87%D1%83%20%D0%BE%D0%B1%D1%81%D1%83%D0%B4%D0%B8%D1%82%D1%8C%20%D0%BA%D0%BE%D1%80%D0%BF%D0%BE%D1%80%D0%B0%D1%82%D0%B8%D0%B2%21',
  maxUrl: 'https://calcul.timurgromov.ru/api/v1/site/messenger-start?provider=max&mode=start&payload=site_meeting_corporate__corporate__contact_page',
  instagramUrl: 'https://instagram.com/timurgromov',
  vkUrl: 'https://vk.com/timurgromovvv',
  youtubeUrl: 'https://www.youtube.com/@timurgromovv'
};

const heroTags = {
  experience: { label: '15+ лет опыта' },
  events: { label: '800+ мероприятий' },
  radio: { label: 'Ведущий Love Radio', className: 'tag-radio' },
  kvn: { label: '10 лет КВН' },
  improv: { label: 'Импровизация' },
  humour: { label: 'Добрый юмор', className: 'tag-humor' },
  contract: { label: 'Договор ИП' },
};

export const hero = {
  title: 'Интеллигентный ведущий на корпоратив в Москве',
  subtitle: 'Современный формат — динамика и атмосфера, в которой комфортно каждому.',
  image: '/assets/hero/portrait.webp',
  imageAlt: 'Тимур Громов — ведущий на корпоратив',
  tags: Object.values(heroTags)
};

export const newYearHero = {
  title: 'Ведущий на новогодний корпоратив в Москве',
  subtitle: 'Тимур Громов — ведущий, который держит темп вечера, бережно вовлекает гостей и собирает программу под характер вашей компании.',
  imageAlt: 'Тимур Громов — ведущий на новогодний корпоратив',
  tags: [
    { label: 'Декабрь' },
    heroTags.experience,
    heroTags.radio,
    heroTags.kvn,
    heroTags.events,
    heroTags.humour,
    heroTags.contract,
  ],
};

const videoMediaBaseUrl = "https://media.89-22-227-133.sslip.io:8443";
export const musicShowreelUrl = `${videoMediaBaseUrl}/live-music-showreel.mp4`;

export const videos = [
  {
    video: `${videoMediaBaseUrl}/timur-on-stage.mp4`,
    cover: '/assets/photos/cover1.webp'
  },
  {
    video: `${videoMediaBaseUrl}/manner-of-communication.mp4`,
    cover: '/assets/photos/cover2.webp'
  },
  {
    video: `${videoMediaBaseUrl}/improvisation.mp4`,
    cover: '/assets/photos/cover3.webp'
  },
  {
    video: `${videoMediaBaseUrl}/guest-interaction.mp4`,
    cover: '/assets/photos/cover4.webp'
  }
];

export const benefits = [
  ['Ведущий + DJ + звук', 'Одна команда и один договор.'],
  ['Организация процесса', 'Чёткий тайминг, согласование с подачей блюд и артистами.'],
  ['Комфортная атмосфера', 'Добрый юмор, внимание к гостям, тёплый формат.'],
  ['Официальный договор ИП', 'Быстрое согласование у бухгалтерии/юристов.'],
  ['Проверенные подрядчики', 'Вокалисты, саксофонист, шоу-программы, фото и видео — только надёжные люди.'],
  ['15+ лет опыта', '800+ событий, работа на Love Radio и 10 лет КВН.']
];

export const eveningFlowStages = [
  [
    'Сбор гостей',
    'Гости приезжают, общаются и осваиваются. Работает фоновая музыка; если в выбранном музыкальном составе есть саксофонист, он сопровождает welcome.'
  ],
  [
    'Открытие и официальная часть',
    'Я открываю вечер, задаю темп, передаю слово руководству и провожу награждения или другие обязательные части без затянутых пауз.'
  ],
  [
    'Основная программа',
    'Вовлекаю гостей через материалы о компании, общение и уместный юмор. Участие добровольное: программу не строю вокруг обязательных конкурсов.'
  ],
  [
    'Музыка и танцы',
    'DJ работает во всех пакетах. В расширенном составе — три музыкальных блока по 30 минут: два вокалиста, при необходимости с саксофонистом и гитаристом.'
  ],
  [
    'Финал вечера',
    'Подводим мероприятие к согласованному завершению: общий финальный момент, благодарности и продолжение музыкальной части.'
  ]
];

export const proofCases = [
  {
    company: 'Ростсельмаш',
    meta: 'Гала-ужин · 9 октября 2026',
    title: 'Гала-ужин маркетинговой конференции',
    description:
      'Заказчик отметил сценарий, адаптированный к теме «Технологии vs Человек? Синергия», уместный юмор и тёплую атмосферу вечера.',
    letter: '/assets/letters/rostselmash-2026.webp',
    thumb: '/assets/letters/rostselmash-2026-400.webp',
    letterAlt: 'Благодарственное письмо компании Ростсельмаш по итогам гала-ужина 9 октября 2026 года'
  },
  {
    company: 'Раймед Групп',
    meta: 'Письмо от 23 января 2025',
    title: 'Ведущий и DJ в ресторане «Зимний сад»',
    description:
      'По итогам корпоратива 21 декабря 2024 компания отметила уютную атмосферу, музыкальную подборку и тактичность.',
    letter: '/assets/letters/L1.webp',
    letterAlt: 'Благодарственное письмо компании Раймед Групп от 23 января 2025 года'
  },
  {
    company: 'Экоразвитие-МО',
    meta: 'Письмо от 9 января 2025',
    title: 'Новогодний корпоратив для команды',
    description:
      'В письме отмечены профессионализм, креативность и качественная предварительная подготовка мероприятия.',
    letter: '/assets/letters/L2.webp',
    letterAlt: 'Благодарственное письмо компании Экоразвитие-МО от 9 января 2025 года'
  },
  {
    company: 'Группа «Т Плюс»',
    meta: 'Письмо от 8 февраля 2017',
    title: 'Стратегическая сессия руководителей',
    description:
      'Заказчик отметил слаженную организацию, стильный и интеллигентный формат, а также работу команды на подготовительном этапе.',
    letter: '/assets/letters/L11.webp',
    letterAlt: 'Благодарственное письмо группы Т Плюс от 8 февраля 2017 года'
  }
];

export const faqItems = [
  {
    question: 'Можно пригласить только ведущего?',
    answer:
      'Нет. Минимальный состав — ведущий и мой DJ. Мы работаем в постоянной связке: DJ знает программу, музыкальные отбивки и ход вечера, поэтому я могу отвечать за результат всей команды.'
  },
  {
    question: 'Когда нужен вариант с DJ и аппаратурой?',
    answer:
      'DJ входит во все мои форматы. Вариант с аппаратурой нужен, когда площадка не предоставляет подходящий комплект звука. Его состав определяется после уточнения площадки, числа гостей и программы — лишнее оборудование в расчёт не включается.'
  },
  {
    question: 'Как проходит подготовка?',
    answer:
      'После проверки даты мы обсуждаем аудиторию, формат, официальную часть и тайминг. Затем фиксируем состав команды, смету и условия в договоре и собираем материалы к программе.'
  },
  {
    question: 'От чего зависит стоимость?',
    answer:
      'От даты, продолжительности, состава команды, площадки и необходимой техники. Поэтому сначала достаточно указать дату, число гостей и желаемый комплект — после этого я подготовлю расчёт.'
  },
  {
    question: 'Что потребуется от организатора?',
    answer:
      'Контактное лицо, основные данные о компании и гостях, информация о площадке, тайминг, награждения и другие обязательные части вечера. Всё остальное собираем по понятному списку в процессе подготовки.'
  },
  {
    question: 'Как забронировать дату?',
    answer:
      'Оставьте заявку на проверку даты. Если дата свободна и формат подходит, согласуем условия и закрепим их договором.'
  }
];

export const workflowSteps = [
  ['Знакомство', 'Созвон или сообщение — обсуждаем задачу и формат.'],
  ['Встреча / консультация', 'Лично или онлайн — 20–25 минут, только по делу.'],
  ['Концепция и смета', 'Предлагаю форматы, подбираю подрядчиков, готовлю расчёт.'],
  ['Договор и организация', 'Бухгалтерия, юристы, тайминг, согласование площадки.'],
  ['Мероприятие', 'Всё по плану: комфорт, атмосфера и результат.']
];

const currentPhoto = (file: string, alt: string, priority = false) => ({
  src: `/assets/photos/gal/current/${file}-1024.webp`,
  srcset: `/assets/photos/gal/current/${file}-640.webp 640w, /assets/photos/gal/current/${file}-1024.webp 1024w`,
  avifSrcset: `/assets/photos/gal/current/${file}-640.avif 640w, /assets/photos/gal/current/${file}-1024.avif 1024w`,
  sizes: '(max-width: 768px) calc(100vw - 36px), 420px',
  alt,
  loading: priority ? ('eager' as const) : ('lazy' as const),
  fetchpriority: priority ? ('high' as const) : undefined
});

const eventPhoto = (number: number, alt: string) => ({
  src: `/assets/photos/gal/P${number}.webp`,
  alt,
  loading: 'lazy' as const,
  fetchpriority: undefined
});

export const photos = [
  currentPhoto('current-07-stage-floor', 'Тимур Громов ведёт корпоратив на сцене', true),
  eventPhoto(2, 'Тимур Громов общается с группой гостей'),
  currentPhoto('current-09-with-guests', 'Тимур Громов с гостями корпоратива'),
  eventPhoto(7, 'Гости танцуют на корпоративе'),
  eventPhoto(5, 'Интерактив с гостями во время программы'),
  currentPhoto('current-03-gesture', 'Тимур Громов обращается к гостям'),
  eventPhoto(3, 'Тимур Громов проводит интерактив с гостем'),
  currentPhoto('current-08-gray-mic', 'Тимур Громов ведёт программу с микрофоном'),
  eventPhoto(9, 'Общение с гостями на мероприятии'),
  eventPhoto(6, 'Активная часть программы с гостями'),
  currentPhoto('current-04-door', 'Тимур Громов встречает гостей перед программой'),
  eventPhoto(12, 'Тимур Громов работает вместе с гостем'),
  currentPhoto('current-05-portrait', 'Тимур Громов на площадке мероприятия'),
  eventPhoto(1, 'Тимур Громов ведёт программу на сцене')
];

const letterOrder = [1, 2, 11, 3, 4, 5, 6, 7, 8, 9, 10, 12, 13];

export const letters = [
  {
    src: '/assets/letters/rostselmash-2026.webp',
    thumb: '/assets/letters/rostselmash-2026-400.webp',
    alt: 'Благодарственное письмо компании Ростсельмаш по итогам гала-ужина 9 октября 2026 года'
  },
  ...letterOrder.map((number) => ({
    src: `/assets/letters/L${number}.webp`,
    thumb: `/assets/letters/L${number}.webp`,
    alt: `Благодарственное письмо ${number}`
  }))
];

export const contactPage = {
  title: 'Свяжитесь со мной — Тимур Громов',
  description: 'Выберите удобный мессенджер для связи. Отвечу лично и пришлю материалы.',
  url: 'https://corp.timurgromov.ru/contact/',
  heading: 'ВЫБЕРИТЕ УДОБНЫЙ МЕССЕНДЖЕР',
  subtitle: 'Я ПРИШЛЮ МАТЕРИАЛЫ ПО ПОДГОТОВКЕ К КОРПОРАТИВУ',
  footer: 'ОТВЕЧУ ЛИЧНО И ПРИШЛЮ МАТЕРИАЛЫ'
};

export const structuredData = {
  '@context': 'https://schema.org',
  '@type': 'ProfessionalService',
  name: contact.name,
  description: 'Ведущий на корпоратив в Москве. Интеллигентный формат, DJ и звук под ключ.',
  url: siteMeta.url,
  image: siteMeta.ogImage,
  telephone: contact.phoneSchema,
  email: contact.email,
  areaServed: {
    '@type': 'City',
    name: 'Москва'
  }
};
