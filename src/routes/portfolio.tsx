import { createFileRoute } from '@tanstack/react-router'
import { PortfolioPage } from '../components/InnerPages'
import { pageHead } from '../data/site'

export const Route = createFileRoute('/portfolio')({
  component: PortfolioPage,
  head: () => pageHead('/portfolio', 'Портфоліо: до та після | ФасадКонтур', 'Порівняння до та після ремонту міжпанельних швів, фасадних і висотних робіт. Відкрийте галерею або обговоріть схожий ремонт телефоном.'),
})
