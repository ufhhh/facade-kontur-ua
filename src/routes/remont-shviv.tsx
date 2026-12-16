import { createFileRoute } from '@tanstack/react-router'
import { SeamsPage } from '../components/InnerPages'
import { pageHead } from '../data/site'

export const Route = createFileRoute('/remont-shviv')({
  component: SeamsPage,
  head: () => pageHead('/remont-shviv', 'Ремонт міжпанельних швів | ФасадКонтур', 'Герметизація, утеплення та гідроізоляція міжпанельних швів. Обговоріть протікання або промерзання зі спеціалістом телефоном.'),
})
