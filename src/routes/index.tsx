import { createFileRoute } from '@tanstack/react-router'
import { HomePage } from '../components/HomePage'
import { pageHead, site } from '../data/site'

export const Route = createFileRoute('/')({
  component: HomePage,
  head: () => pageHead('/', 'Ремонт міжпанельних швів і фасадів | ФасадКонтур', site.description),
})
