export const categories = ['Міжпанельні шви', 'Фасади', 'Утеплення', 'Висотні роботи'] as const

export type Project = {
  id: string
  category: (typeof categories)[number]
  title: string
  before: { image: string; alt: string }
  after: { image: string; alt: string }
  illustrative?: boolean
}

export const projects: Project[] = [
  {
    id: 'panel-joint', category: 'Міжпанельні шви', title: 'Відновлення міжпанельного шва', illustrative: true,
    before: { image: 'seam-before', alt: 'Пошкоджений міжпанельний шов із тріщинами та потемнінням' },
    after: { image: 'seam-after', alt: 'Рівний герметизований шов між бетонними панелями' },
  },
  {
    id: 'residential-facade', category: 'Фасади', title: 'Оновлення фасаду багатоповерхівки', illustrative: true,
    before: { image: 'facade-before', alt: 'Фасад багатоповерхівки зі зношеним зовнішнім покриттям' },
    after: { image: 'facade-after', alt: 'Той самий фасад з оновленим світлим покриттям і сірими акцентами' },
  },
  {
    id: 'window-insulation', category: 'Утеплення', title: 'Утеплення стіни навколо вікна', illustrative: true,
    before: { image: 'insulation-before', alt: 'Вікно з пошкодженою штукатуркою на прилеглій ділянці стіни' },
    after: { image: 'insulation-after', alt: 'Вікно після утеплення стіни й оздоблення укосів' },
  },
  {
    id: 'high-access', category: 'Висотні роботи', title: 'Локальний ремонт стіни на висоті', illustrative: true,
    before: { image: 'height-before', alt: 'Фахівець на канатах оглядає потріскану ділянку фасаду' },
    after: { image: 'height-after', alt: 'Відновлена ділянка зовнішньої стіни між двома вікнами' },
  },
]
