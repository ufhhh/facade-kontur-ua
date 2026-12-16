import { createFileRoute } from '@tanstack/react-router'
import { FacadesPage } from '../components/InnerPages'
import { pageHead } from '../data/site'

export const Route = createFileRoute('/fasadni-roboty')({
  component: FacadesPage,
  head: () => pageHead('/fasadni-roboty', 'Фасадні роботи та утеплення | ФасадКонтур', 'Будівництво, ремонт, утеплення та оздоблення фасадів житлових і комерційних будівель. Консультація щодо фасадних робіт телефоном.'),
})
