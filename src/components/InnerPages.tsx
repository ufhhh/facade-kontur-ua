import { ArrowUpRight, Check, Clock3, MapPin, MessageCircle, Phone } from 'lucide-react'
import type { ReactNode } from 'react'
import { advantages, experience } from '../data/content'
import { projects } from '../data/projects'
import { site } from '../data/site'
import { Gallery } from './Gallery'
import { Callout, Eyebrow, PhoneButton, PhoneLinks, SectionHeading, SiteImage } from './Layout'

function PageHero({ label, title, text, image, alt, action }: { label: string; title: string; text: string; image?: string; alt?: string; action: string }) {
  return (
    <section className={`page-hero dark${image ? ' with-photo' : ''}`}>
      <div className="container page-hero-inner">
        <div className="page-hero-copy"><Eyebrow>{label}</Eyebrow><h1>{title}</h1><p>{text}</p><div className="stack-actions"><PhoneButton>{action}</PhoneButton><PhoneLinks /></div></div>
        {image && <figure><SiteImage name={image} alt={alt ?? ''} sizes="(min-width: 1240px) 620px, (min-width: 800px) 48vw, 92vw" priority /><figcaption>Ілюстрація</figcaption></figure>}
      </div>
    </section>
  )
}

function DetailBlock({ label, title, children, image, alt }: { label: string; title: string; children: ReactNode; image: string; alt: string }) {
  return (
    <section className="section detail-section"><div className="container detail-layout">
      <div className="detail-copy"><Eyebrow>{label}</Eyebrow><h2>{title}</h2>{children}<PhoneLinks className="section-phones" /></div>
      <figure className="editorial-photo"><SiteImage name={image} alt={alt} sizes="(min-width: 1240px) 530px, (min-width: 800px) 44vw, 92vw" /><figcaption>Ілюстрація</figcaption></figure>
    </div></section>
  )
}

function CheckList({ items }: { items: readonly string[] }) {
  return <ul className="check-list">{items.map((item) => <li key={item}><Check size={18} aria-hidden="true" />{item}</li>)}</ul>
}

const seamSteps = [
  { title: 'Огляд стиків', text: 'Визначаємо стан шва, джерело вологи та обсяг ремонту.' },
  { title: 'Підготовка', text: 'Видаляємо відшарований матеріал і очищаємо основу перед герметизацією.' },
  { title: 'Відновлення шва', text: 'За потреби відновлюємо заповнення й теплоізоляцію, наносимо сумісний герметик.' },
  { title: 'Перевірка результату', text: 'Перевіряємо суцільність покриття й здаємо погоджені роботи.' },
]

export function SeamsPage() {
  return (
    <>
      <PageHero label="Послуги / Герметизація" title="Ремонт міжпанельних швів" text="Оцінюємо стан стиків, усуваємо зовнішні причини продування й протікань та відновлюємо захист між панелями." image="seams" alt="Спеціаліст оглядає стик бетонних панелей" action="Отримати консультацію телефоном" />
      <DetailBlock label="01 / Причини та ознаки" title="Коли шов потребує ремонту" image="height" alt="Огляд стику панелей з використанням промислового альпінізму">
        <p>Герметик зношується під впливом опадів, перепадів температур і руху панелей. Коли він тріскається або відшаровується, крізь стик може проникати вода та холодне повітря.</p>
        <CheckList items={['Плями вологи після дощу біля стиків або в кутах', 'Холодна стіна, відчутне продування або промерзання', 'Пліснява в зоні зовнішньої стіни', 'Видимі тріщини або відшарування герметика']} />
        <p>Схожі ознаки можуть мати інші причини. Щоб не ремонтувати зайве, спочатку оглядаємо фасад.</p>
      </DetailBlock>
      <section className="section process-section"><div className="container">
        <SectionHeading tag="02 / Технологія робіт" title="Як відновлюємо шви"><p>Відновлений шов зменшує проникнення вологи й повітря. Якщо пошкоджене заповнення, відновлюємо і його теплоізоляційні властивості.</p></SectionHeading>
        <ol className="process-grid">{seamSteps.map(({ title, text }, index) => <li key={title}><span className="step-index" aria-hidden="true">0{index + 1}</span><h3>{title}</h3><p>{text}</p></li>)}</ol>
        <div className="section-actions"><PhoneButton>Викликати спеціаліста на огляд</PhoneButton><PhoneLinks /></div>
      </div></section>
      <Callout tag="Консультація телефоном" title="Обговорімо стан ваших міжпанельних швів" text="Розкажіть, де й коли з’явилися плями, холод або протяг. Підкажемо, чи варто оглянути шви на фасаді." />
    </>
  )
}

const facadeServices = [
  { title: 'Будівництво фасадів', text: 'Виконуємо фасадні роботи на нових об’єктах відповідно до погодженого проєкту.' },
  { title: 'Утеплення', text: 'Підбираємо систему утеплення з урахуванням матеріалу стін і стану основи.' },
  { title: 'Ремонт тріщин', text: 'Визначаємо характер пошкоджень і підбираємо спосіб відновлення поверхні.' },
  { title: 'Штукатурні роботи', text: 'Вирівнюємо пошкоджені ділянки та готуємо основу до фінішного покриття.' },
  { title: 'Фарбування', text: 'Оновлюємо колір і захисне покриття матеріалами для зовнішніх робіт.' },
  { title: 'Декоративне оздоблення', text: 'Узгоджуємо фактуру й колір, щоб оздоблення пасувало до будівлі.' },
  { title: 'Гідроізоляція', text: 'Захищаємо від опадів ділянки фасаду, де руйнуються захисні шари або протікають стики.' },
  { title: 'Відновлення багатоповерхівок', text: 'Виконуємо локальний або комплексний ремонт житлових і комерційних будівель.' },
  { title: 'Висотні роботи', text: 'Для важкодоступних ділянок оцінюємо можливість роботи методом промислового альпінізму.' },
]

export function FacadesPage() {
  return (
    <>
      <PageHero label="Послуги / Будівництво та ремонт" title="Фасадні роботи" text="Будуємо, утеплюємо й відновлюємо фасади житлових і комерційних будівель. Працюємо і з локальними пошкодженнями, і з великими обсягами." image="facade" alt="Оздоблений фасад сучасної багатоповерхівки" action="Зателефонувати щодо фасадних робіт" />
      <section className="section section-services"><div className="container">
        <SectionHeading tag="01 / Види робіт" title="Що робимо з фасадами"><p>Визначаємо, що саме необхідно вашій будівлі, і погоджуємо обсяг перед початком робіт.</p><PhoneLinks /></SectionHeading>
        <div className="service-grid">{facadeServices.map(({ title, text }, index) => <article className="service-card" key={title}><div className="service-body"><span className="step-index" aria-hidden="true">0{index + 1}</span><h3>{title}</h3><p>{text}</p><a className="text-link" href={site.phones[index % 2].href}>Зателефонувати щодо фасадних робіт <ArrowUpRight size={17} aria-hidden="true" /></a></div></article>)}</div>
      </div></section>
      <DetailBlock label="02 / Оцінка вартості" title="Кошторис залежить від будівлі" image="insulation" alt="Фахівець встановлює теплоізоляцію біля вікна">
        <p>Остаточна вартість залежить від стану фасаду, висоти будівлі, обсягу та складності робіт. Погоджуємо кошторис і терміни після оцінки об’єкта.</p><PhoneButton>Дізнатися вартість телефоном</PhoneButton>
      </DetailBlock>
      <Callout tag="Фасадні роботи" title="Потрібен ремонт фасаду?" action="Зателефонувати щодо фасаду" />
    </>
  )
}

export function AboutPage() {
  return (
    <>
      <PageHero label="Про компанію / Наш підхід" title="11 років роботи з фасадами" text="ФасадКонтур — команда спеціалістів із ремонту міжпанельних швів, фасадних і висотних робіт." image="height" alt="Спеціаліст оглядає бетонну стіну будинку на висоті" action="Обговорити ремонт" />
      <DetailBlock label="01 / Досвід і професіоналізм" title={experience.title} image="seams" alt="Огляд стику між бетонними панелями">
        <p>{experience.text}</p><blockquote>{experience.quote}</blockquote>
      </DetailBlock>
      <section className="section process-section"><div className="container detail-layout about-principles">
        <div><Eyebrow>02 / Робочі принципи</Eyebrow><h2>Працюємо за погодженим планом</h2><p>Спочатку оцінюємо будівлю, узгоджуємо обсяг, матеріали, вартість та строки. Команда дотримується технології робіт і показує результат після завершення.</p></div>
        <CheckList items={advantages} />
      </div></section>
      <Callout />
    </>
  )
}

export function PortfolioPage() {
  return (
    <>
      <PageHero label="Портфоліо / До та після" title="Наші роботи" text="Порівняйте вигляд швів і фасадів до та після ремонту. Оберіть категорію й відкрийте зображення, щоб роздивитися деталі." action="Обговорити схожий проєкт телефоном" />
      <section className="section gallery-section"><div className="container">
        <SectionHeading tag="01 / Галерея" title="До та після ремонту">{projects.some(({ illustrative }) => illustrative) && <p>Пари, позначені як «Ілюстрація», показують можливий результат робіт, а не виконані об’єкти.</p>}</SectionHeading>
        <Gallery />
      </div></section>
      <Callout tag="Обговорімо ваш об’єкт" title="Потрібні схожі роботи?" action="Обговорити схожий проєкт телефоном" />
    </>
  )
}

export function ContactsPage() {
  return (
    <>
      <PageHero label="Контакти / Прямий зв’язок" title="Контакти" text="Зателефонуйте, щоб обговорити проблему, дізнатися, від чого залежить вартість, або домовитися про огляд." action="Зателефонувати зараз" />
      <section className="section contacts-section"><div className="container">
        <SectionHeading tag="01 / Як нас знайти" title="Зв’язок зі спеціалістом" />
        <div className="contacts-grid">
          <div className="contact-info">
            <div className="contact-line"><Phone aria-hidden="true" /><div><h3>Телефони</h3><PhoneLinks /></div></div>
            <div className="contact-line"><Clock3 aria-hidden="true" /><div><h3>Графік роботи</h3><p>{site.location.hours || 'Актуальні години роботи й час огляду уточнюйте телефоном.'}</p></div></div>
            <div className="contact-line"><MapPin aria-hidden="true" /><div><h3>{site.location.address ? 'Адреса' : 'Виїзд на об’єкт'}</h3><p>{site.location.address || 'Назвіть населений пункт і адресу будівлі під час дзвінка. Спеціаліст повідомить, чи можливий виїзд.'}</p></div></div>
            {site.messengers.length > 0 && <div className="contact-line"><MessageCircle aria-hidden="true" /><div><h3>Месенджери</h3><div className="phone-links">{site.messengers.map(({ name, url }) => <a key={name} href={url}>{name}</a>)}</div></div></div>}
          </div>
          <figure className="contact-map"><iframe title={site.location.address ? `Карта — ${site.location.address}` : 'Інтерактивна карта України в OpenStreetMap'} src={site.location.map} loading="lazy" referrerPolicy="strict-origin-when-cross-origin" /><figcaption>{site.location.address || 'Карта України для орієнтування. Локацію та можливість виїзду уточнюйте телефоном.'}</figcaption></figure>
        </div>
      </div></section>
    </>
  )
}
