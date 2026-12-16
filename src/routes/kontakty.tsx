import { createFileRoute } from '@tanstack/react-router'
import { ContactsPage } from '../components/InnerPages'
import { pageHead } from '../data/site'

export const Route = createFileRoute('/kontakty')({
  component: ContactsPage,
  head: () => pageHead('/kontakty', 'Контакти та консультація | ФасадКонтур', 'Телефони ФасадКонтур: +380 97 770 97 55 та +380 68 986 19 36. Зателефонуйте, щоб отримати консультацію або домовитися про огляд фасаду.'),
})
