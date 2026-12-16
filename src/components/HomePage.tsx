import { Link } from '@tanstack/react-router'
import { ArrowDownRight, ArrowUpRight, Check, Plus } from 'lucide-react'
import { advantages, experience, faq, process, services, trust } from '../data/content'
import { projects } from '../data/projects'
import { site } from '../data/site'
import { Gallery } from './Gallery'
import { Callout, Eyebrow, PhoneButton, PhoneLinks, SectionHeading, SiteImage } from './Layout'

function Hero() {
  return (
    <section className="hero dark">
      <SiteImage className="hero-image" name="hero" alt="Промисловий альпініст оглядає бетонний фасад багатоповерхівки, ілюстрація" sizes="(max-width: 719px) 650px, 100vw" widths={[640, 960, 1440, 1920, 2300]} priority />
      <div className="container hero-inner">
        <div className="hero-content">
          <Eyebrow>Ремонт · Герметизація · Висотні роботи</Eyebrow>
          <h1>Ремонт міжпанельних<br className="desktop-break" /> швів і фасадів<br className="desktop-break" /> <em>з досвідом 11 років</em></h1>
          <p>Захищаємо будинки від вологи, холоду,<br className="desktop-break" /> протікань і руйнування</p>
          <div className="hero-actions">
            <PhoneButton>Зателефонувати зараз</PhoneButton>
            <PhoneButton secondary phone={1}>Отримати консультацію телефоном</PhoneButton>
          </div>
          <PhoneLinks className="hero-phones" />
        </div>
        <div className="hero-caption"><ArrowDownRight size={19} strokeWidth={1.5} aria-hidden="true" /><span>01 / ФАСАДНІ РОБОТИ<small>Ілюстрація</small></span></div>
      </div>
    </section>
  )
}

function Services() {
  return (
    <section className="section section-services" id="posluhy">
      <div className="container">
        <SectionHeading tag="01 / Що ми робимо" title="Наші послуги"><p>Від герметизації одного шва до комплексного відновлення фасаду. Працюємо з житловими та комерційними будівлями.</p><PhoneLinks /></SectionHeading>
        <div className="service-grid">
          {services.map(({ title, text, icon: Icon, image, alt }, index) => (
            <article className={`service-card${image ? ' service-feature' : ''}`} key={title}>
              {image && <div className="service-photo"><SiteImage name={image} alt={`${alt} — ілюстрація`} sizes="(min-width: 1240px) 390px, (min-width: 768px) 32vw, 92vw" /><span>0{index + 1}</span></div>}
              <div className="service-body"><span className="service-icon"><Icon size={22} strokeWidth={1.6} aria-hidden="true" /></span><h3>{title}</h3><p>{text}</p><a className="text-link" href={site.phones[index % 2].href}>Зателефонувати щодо послуги <ArrowUpRight size={17} aria-hidden="true" /></a></div>
            </article>
          ))}
        </div>
        <div className="section-actions"><PhoneButton>Дізнатися вартість телефоном</PhoneButton></div>
      </div>
    </section>
  )
}

function Experience() {
  return (
    <>
      <section className="section dark why-section">
        <div className="container why-layout">
          <figure className="editorial-photo"><SiteImage name="height" alt="Робота промислового альпініста біля міжпанельного стику" sizes="(min-width: 1020px) 530px, (min-width: 760px) 46vw, 92vw" /><figcaption>02 / ВИСОТНІ РОБОТИ · ІЛЮСТРАЦІЯ</figcaption><div className="experience-badge" aria-hidden="true"><strong>11</strong><span>РОКІВ<br />ДОСВІДУ</span></div></figure>
          <div><Eyebrow>02 / Принципи роботи</Eyebrow><h2>Чому обирають нас</h2><ul className="check-list">{advantages.map((item) => <li key={item}><Check size={18} aria-hidden="true" />{item}</li>)}</ul><div className="stack-actions"><PhoneButton>Обговорити ремонт</PhoneButton><PhoneLinks /></div></div>
        </div>
      </section>
      <section className="section experience-section">
        <div className="container experience-layout">
          <div><Eyebrow>03 / Досвід і професіоналізм</Eyebrow><h2>{experience.title}</h2></div>
          <div><p>{experience.text}</p><blockquote>{experience.quote}</blockquote><div className="stack-actions"><PhoneButton secondary phone={1}>Отримати консультацію телефоном</PhoneButton><PhoneLinks /></div></div>
        </div>
      </section>
    </>
  )
}

function Process() {
  return (
    <section className="section process-section">
      <div className="container">
        <SectionHeading tag="04 / Порядок робіт" title="Як ми працюємо"><p>Від першого дзвінка до здачі об’єкта: ви знаєте, що робимо, скільки це коштує та коли чекати на результат.</p></SectionHeading>
        <ol className="process-grid">{process.map(({ title, text }, index) => <li key={title}><span className="step-index" aria-hidden="true">0{index + 1}</span><h3>{title}</h3><p>{text}</p></li>)}</ol>
        <div className="section-actions"><PhoneButton>Викликати спеціаліста на огляд</PhoneButton><PhoneLinks /></div>
      </div>
    </section>
  )
}

function FAQ() {
  return (
    <section className="section faq-section">
      <div className="container faq-layout">
        <div><Eyebrow>06 / Відповіді спеціаліста</Eyebrow><h2>Поширені<br />запитання</h2><p>Не знайшли відповіді? Розкажіть нам, що вас турбує.</p><div className="stack-actions"><PhoneButton>Зателефонувати зараз</PhoneButton><PhoneLinks /></div></div>
        <div>{faq.map(({ question, answer }, index) => {
          const phone = site.phones[index % 2]
          return <details className="faq-item" key={question}><summary>{question}<Plus size={21} aria-hidden="true" /></summary><p>{answer} Зателефонуйте за номером <a href={phone.href}>{phone.label}</a>, щоб обговорити ваш випадок.</p></details>
        })}</div>
      </div>
    </section>
  )
}

export function HomePage() {
  const business = {
    '@context': 'https://schema.org', '@type': 'HomeAndConstructionBusiness', name: site.name, url: site.origin,
    description: site.description, telephone: site.phones[0].href.slice(4),
    contactPoint: site.phones.map(({ href }) => ({ '@type': 'ContactPoint', telephone: href.slice(4), contactType: 'customer service', availableLanguage: 'uk' })),
    ...(site.location.address ? { address: { '@type': 'PostalAddress', streetAddress: site.location.address } } : {}),
  }

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(business).replace(/</g, '\\u003c') }} />
      <Hero />
      <div className="trust-strip"><ul className="container">{trust.map(({ icon: Icon, text }) => <li key={text}><Icon size={24} strokeWidth={1.7} aria-hidden="true" /><span>{text}</span></li>)}</ul></div>
      <Services />
      <Experience />
      <Process />
      <section className="section gallery-section" id="roboty">
        <div className="container">
          <SectionHeading tag="05 / До та після" title="Наші роботи"><p>{projects.some(({ illustrative }) => illustrative) ? 'Ілюстрації показують, як може змінитися фасад після ремонту. Це не фото виконаних об’єктів.' : 'Порівняйте стан фасадів і міжпанельних швів до та після ремонту.'}</p><Link className="text-link" to="/portfolio">Переглянути портфоліо <ArrowUpRight size={17} aria-hidden="true" /></Link></SectionHeading>
          <Gallery compact />
          <div className="section-actions"><PhoneButton phone={1}>Обговорити схожий проєкт телефоном</PhoneButton><PhoneLinks /></div>
        </div>
      </section>
      <Callout />
      <FAQ />
    </>
  )
}
