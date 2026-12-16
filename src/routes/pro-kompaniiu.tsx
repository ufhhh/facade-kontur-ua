import { createFileRoute } from '@tanstack/react-router'
import { AboutPage } from '../components/InnerPages'
import { pageHead } from '../data/site'

export const Route = createFileRoute('/pro-kompaniiu')({
  component: AboutPage,
  head: () => pageHead('/pro-kompaniiu', 'Про компанію та досвід | ФасадКонтур', '11 років досвіду ремонту міжпанельних швів і фасадів. Дізнайтеся, як команда ФасадКонтур оцінює будівлю й виконує роботи.'),
})
