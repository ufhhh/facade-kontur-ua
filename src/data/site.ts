export const site = {
  name: 'ФасадКонтур',
  description: 'Ремонтуємо міжпанельні шви та фасади житлових і комерційних будівель. 11 років досвіду. Телефонуйте, щоб обговорити ремонт і отримати консультацію.',
  origin: 'https://construction-company-52468f.netlify.app',
  slogan: 'Захистіть свій будинок від вологи, холоду та руйнування. Зателефонуйте нам — проконсультуємо та підкажемо оптимальне рішення.',
  phones: [
    { label: '+380 97 770 97 55', href: 'tel:+380977709755' },
    { label: '+380 68 986 19 36', href: 'tel:+380689861936' },
  ],
  location: {
    address: '',
    hours: '',
    map: 'https://www.openstreetmap.org/export/embed.html?bbox=21.5%2C43.7%2C41.4%2C53.5&layer=mapnik',
  },
  messengers: [] as Array<{ name: 'Viber' | 'Telegram' | 'WhatsApp'; url: string }>,
}

export const navigation = [
  { to: '/', label: 'Головна' },
  { to: '/remont-shviv', label: 'Ремонт швів' },
  { to: '/fasadni-roboty', label: 'Фасадні роботи' },
  { to: '/pro-kompaniiu', label: 'Про компанію' },
  { to: '/portfolio', label: 'Портфоліо' },
  { to: '/kontakty', label: 'Контакти' },
] as const

export function pageHead(path: string, title: string, description: string) {
  const url = `${site.origin}${path}`
  return {
    meta: [
      { title },
      { name: 'description', content: description },
      { property: 'og:title', content: title },
      { property: 'og:description', content: description },
      { property: 'og:url', content: url },
      { name: 'twitter:title', content: title },
      { name: 'twitter:description', content: description },
    ],
    links: [{ rel: 'canonical', href: url }],
  }
}
