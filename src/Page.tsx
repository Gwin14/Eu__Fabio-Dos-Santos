import Silk from './components/rb/Silk'
import DecryptedText from './components/rb/DecryptedText'
import CountUp from './components/rb/CountUp'
import SpotlightCard from './components/rb/SpotlightCard'
import CopyEmail from './CopyEmail'
import { inboxWindow, inboxChat, hikariCode, lutraCode, stackDiagram, cvCode } from './fragments'

export const EMAIL = 'contato@fabiosantos.dev.br'
const MAILTO = `mailto:${EMAIL}?subject=Projeto`
const MAIN_ACTION = 'Enviar um email'

const Arrow = () => (
  <svg className="m-arrow" viewBox="0 0 12 12" aria-hidden="true">
    <path className="m-arrow__stem" d="M1 6h8" />
    <path className="m-arrow__head" d="M4.5 2.5 8 6l-3.5 3.5" />
  </svg>
)

const Chev = () => (
  <svg className="chev" viewBox="0 0 12 12" aria-hidden="true">
    <path d="M3 4.5l3 3 3-3" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
  </svg>
)

/* ───────────────────────── nav ───────────────────────── */

export function Nav() {
  return (
    <div className="wrap nav__bar">
      <a className="skip-link" href="#top">Pular para o conteúdo</a>
      <a className="nav__logo" href="#top">Fábio Santos</a>
      <nav className="nav__links" aria-label="Principal">
        <div className="nav__item">
          <a className="nav__link" href="#sites">Projetos <Chev /></a>
          <div className="nav__menu">
            <div className="wrap grid">
              <div className="menu-col span-3">
                <p className="t-label">Web</p>
                <a href="#atendimento">Omnicat<span>Atendimento com IA</span></a>
                <a href="#sites">Sites<span>Hotel, guia e imobiliária</span></a>
              </div>
              <div className="menu-col span-3">
                <p className="t-label">Apps e Windows</p>
                <a href="#apps">Apps<span>Câmera, fotos e vídeo</span></a>
                <a href="#windows">Windows<span>Backup e caixas de mercado</span></a>
              </div>
              <a className="menu-card span-3 start-10" href="#sites">
                <div className="panel"><img className="frame__img" src="shots/cantos-720.jpg" alt="Página inicial do Cantos do Litoral com barcos na areia vistos de cima" loading="lazy" width={720} height={450} /></div>
                <span className="t-card">Cantos do Litoral</span>
                <span className="t-small muted">Guia de praias de Palhoça</span>
              </a>
            </div>
          </div>
        </div>
        <div className="nav__item"><a className="nav__link" href="#apps">Apps</a></div>
        <div className="nav__item"><a className="nav__link" href="#ferramentas">Ferramentas</a></div>
        <div className="nav__item"><a className="nav__link" href="#experiencia">Experiência</a></div>
      </nav>
      <div className="nav__actions">
        <a className="btn btn--primary" href={MAILTO}>{MAIN_ACTION}</a>
      </div>
      <button className="nav__toggle" type="button" aria-expanded="false" aria-label="Menu">
        <svg width="18" height="18" viewBox="0 0 18 18" aria-hidden="true"><path d="M2 5h14M2 13h14" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" /></svg>
      </button>
    </div>
  )
}

/* ───────────────────────── hero ───────────────────────── */

const repos: [string, string, string][] = [
  ['projeto-omnichannel', 'TypeScript', '13 nov'],
  ['Teto-condicoes-de-drone', 'TypeScript', '12 nov'],
  ['Lutra-lut-applier', 'TypeScript', '12 nov'],
  ['Robocopy-GUI', 'Rust', '10 nov'],
  ['Hikari', 'TypeScript', '9 nov'],
  ['Komorebi', 'JavaScript', '8 nov'],
]

function HeroTerminal() {
  return (
    <div className="ui ui-panel ui-term hero-term" role="img" aria-label="Terminal listando os repositórios mais recentes de Fábio no GitHub">
      <div className="ui-term__head">
        <span className="ui-dots" aria-hidden="true"><i></i><i></i><i></i></span>
        <span className="ui-term__title">~/github</span>
        <span className="ui-meta">zsh</span>
        <span className="ui-spacer"></span>
        <span className="ui-chip ui-chip--plain ui-term__branch">Gwin14</span>
      </div>
      <div className="ui-term__screen" aria-hidden="true">
        <div className="ui-term__ln ui-term__cmd"><span className="ui-term__cwd">~/github</span><span className="ui-term__sig">$</span><span className="ui-term__typed">gh repo list Gwin14 --limit 6</span></div>
        <div className="ui-term__ln ht-cols"><span>Repositório</span><span>Linguagem</span><span>Atualizado</span></div>
        {repos.map(([name, lang, date]) => (
          <div className="ui-term__ln ht-row" key={name}>
            <DecryptedText
              text={name}
              animateOn="view"
              sequential
              revealDirection="start"
              speed={28}
              className="ht-name"
              encryptedClassName="ht-enc"
            />
            <span className="ht-lang" data-lang={lang}>{lang}</span>
            <span className="ui-term__dim">{date}</span>
          </div>
        ))}
        <div className="ui-term__ln ui-term__gap"></div>
        <div className="ui-term__ln ui-term__done">
          <span className="ui-term__ok"><svg viewBox="0 0 16 16"><path d="m4.5 8.3 2.4 2.4 4.6-5" /></svg></span>
          <b>Mostrando 6 de <CountUp to={54} from={0} duration={1.6} trigger="load" /> repositórios</b>
        </div>
        <div className="ui-term__ln ui-term__cmd"><span className="ui-term__cwd">~/github</span><span className="ui-term__sig">$</span><i className="ui-term__caret"></i></div>
      </div>
    </div>
  )
}

function Hero() {
  return (
    <section className="hero hero--split" data-enter aria-labelledby="hero-h">
      <div className="wrap">
        <div className="hero-text grid hero__grid">
          <div className="hero__text span-5">
            <h1 id="hero-h">Desenvolvedor full stack em Florianópolis</h1>
            <p className="hero__lead">Faço sites em Next.js, apps para iPhone e Android em React Native e programas para Windows em Rust e C#. Hoje cuido da TI do Santos Supermercados.</p>
            <div className="btn-row">
              <a className="btn btn--primary" href={MAILTO}>{MAIN_ACTION}<Arrow /></a>
              <a className="btn btn--secondary" href="#sites">Ver os projetos</a>
            </div>
          </div>
          <div className="hero__media span-6 start-7" data-visual>
            <div className="hero-silk" aria-hidden="true">
              <Silk color="#16243d" sheenColor="#5ab9fc" speed={0.6} scale={1.1} sheen={0.55} glow={0.35} noiseIntensity={0.9} rotation={0.35} mouseInteraction intro={false} dpr={1} />
            </div>
            <HeroTerminal />
          </div>
        </div>
      </div>
    </section>
  )
}

/* ───────────────────────── app frame: Omnicat ───────────────────────── */

function Atendimento() {
  return (
    <section className="section" id="atendimento" aria-labelledby="atendimento-h">
      <div className="wrap">
        <div className="grid grid--top">
          <h2 id="atendimento-h" className="span-5">Omnicat, a caixa de entrada com IA</h2>
          <div className="span-6 start-7 stack-4">
            <p className="t-lead">O Omnicat junta WhatsApp, Instagram, Messenger e o chat do site. A IA responde com a base de conhecimento da empresa e passa o resto para a equipe.</p>
            <a className="link" href="https://projeto-omnichannel.vercel.app" target="_blank" rel="noopener">Abrir o Omnicat</a>
          </div>
        </div>
        <div className="ui app fill" role="img" aria-label="A caixa de entrada do Omnicat: a lista de conversas de todos os canais ao lado da conversa aberta, em que a IA responde sobre entregas e frete" data-ui-pause-host>
          <div className="app__pane app__pane--list" dangerouslySetInnerHTML={{ __html: inboxWindow }} />
          <div className="app__pane app__pane--open" data-ui-loop dangerouslySetInnerHTML={{ __html: inboxChat }} />
        </div>
      </div>
    </section>
  )
}

/* ───────────────────────── sites: 2x2 ───────────────────────── */

type Site = { name: string; text: string; img: string; alt: string; href: string; stack: string }
const sites: Site[] = [
  { name: 'Hotel Pousada Santos', text: 'Site da pousada na Praia da Pinheira em português, inglês e espanhol. A família edita textos e fotos pelo Sanity.', img: 'shots/pousada.jpg', alt: 'Página inicial do Hotel Pousada Santos com a Praia da Pinheira vista de cima', href: 'https://hotelpousadasantos.com.br', stack: 'Next.js · Sanity · next-intl' },
  { name: 'Cantos do Litoral', text: 'Guia de praias, restaurantes e hospedagens de Palhoça, com um portal em que cada negócio edita a própria página.', img: 'shots/cantos.jpg', alt: 'Página inicial do Cantos do Litoral com canoas coloridas na areia vistas de cima', href: 'https://cantosdolitoral.com.br', stack: 'Next.js · Supabase · PostHog' },
  { name: 'Hugo Henrique, corretor', text: 'Catálogo de imóveis para venda e aluguel em Florianópolis, Balneário Camboriú e Itapema, com busca por cidade e valor.', img: 'shots/hugo.jpg', alt: 'Site do corretor Hugo Henrique com uma casa de 210 m² no Campeche e a busca de imóveis', href: 'https://site-hugo-corretor.vercel.app', stack: 'Next.js · TypeScript' },
  { name: 'Komorebi', text: 'Página do app de câmera Komorebi, com o beta para iPhone, os filtros incluídos e a documentação.', img: 'shots/komorebi.jpg', alt: 'Página do Komorebi com três iPhones mostrando o app de câmera', href: 'https://komorebimobile.vercel.app', stack: 'React · Vite' },
]

function SiteCard({ s }: { s: Site }) {
  return (
    <a className="card card--row card--open span-6" href={s.href} target="_blank" rel="noopener">
      <h3>{s.name}</h3>
      <p>{s.text}</p>
      <div className="panel panel--shot">
        <SpotlightCard className="shot-light" spotlightColor="rgba(90, 185, 252, 0.55)" intensity={0.5} spotlightSize={320} borderGlow={0.8} flare={false}>
          <img className="frame__img" src={s.img} srcSet={`${s.img.replace('.jpg', '-720.jpg')} 720w, ${s.img} 1440w`} sizes="(max-width: 639px) 342px, 900px" alt={s.alt} loading="lazy" width={1440} height={900} />
        </SpotlightCard>
      </div>
      <p className="t-small muted site-stack">{s.stack}</p>
    </a>
  )
}

function Sites() {
  return (
    <section className="section g2" id="sites" aria-labelledby="sites-h">
      <div className="wrap">
        <div className="group">
          <div className="section-head">
            <h2 id="sites-h">Sites no ar em Santa Catarina. <span className="muted">Feitos em Next.js e publicados na Vercel.</span></h2>
          </div>
          <div className="grid">
            <SiteCard s={sites[0]} />
            <SiteCard s={sites[1]} />
          </div>
        </div>
        <div className="grid">
          <SiteCard s={sites[2]} />
          <SiteCard s={sites[3]} />
        </div>
      </div>
    </section>
  )
}

/* ───────────────────────── statement: word-highlight ───────────────────────── */

function Statement() {
  return (
    <section className="section statement" id="ti" data-moment="word-highlight" aria-label="TI no Santos Supermercados">
      <div className="wrap">
        <div className="grid grid--top">
          <div className="span-7">
            <p className="t-label">Santos Supermercados, desde julho de 2024</p>
            <p className="mo-wh__text">Cuido da TI das unidades: computadores, impressoras, rede e os programas internos que a equipe usa no caixa e no escritório. Quando algo para no meio do expediente, sou eu quem <strong>resolve</strong>.</p>
          </div>
          <div className="frame frame--photo frame--portrait span-4 start-9">
            <img className="frame__img" src="shots/fabio.jpg" alt="Fábio Santos na praia, de jaqueta escura, sob o céu azul" loading="lazy" width={768} height={1024} style={{ objectPosition: '50% 30%' }} />
          </div>
        </div>
      </div>
    </section>
  )
}

/* ───────────────────────── apps: tabs tour on the dark band ───────────────────────── */

type Tab = { id: string; label: string; name: string; text: string; href: string; linkText: string; screen: React.ReactNode }
const tabs: Tab[] = [
  {
    id: 'komorebi', label: 'Fotografar com LUTs', name: 'Komorebi',
    text: 'App de câmera com controle manual, RAW, filtros LUT e metadados EXIF. Módulos nativos em Swift para Live Photo, retrato e empilhamento de fotos.',
    href: 'https://github.com/Gwin14/Komorebi', linkText: 'Ver o código do Komorebi',
    screen: <div className="at-corner to-edge" style={{ ['--ax' as string]: '48px', ['--ay' as string]: '48px' }}><img className="tab-shot tab-shot--app" src="shots/komorebi-app.jpg" alt="O app Komorebi aberto em três iPhones, com fotos de flores, de uma luminária e de um poste" loading="lazy" width={690} height={540} /></div>,
  },
  {
    id: 'hikari', label: 'Revelar fotos RAW', name: 'Hikari',
    text: 'Editor de fotos não destrutivo que roda na GPU, com revelação RAW nativa no iOS e no Android, curvas, HSL e LUTs 3D.',
    href: 'https://github.com/Gwin14/Hikari', linkText: 'Ver o código do Hikari',
    screen: <div className="at-rise to-edge" style={{ ['--w' as string]: '460px', ['--ax' as string]: '48px', ['--ay' as string]: '48px' }} dangerouslySetInnerHTML={{ __html: hikariCode }} />,
  },
  {
    id: 'lutra', label: 'Corrigir vídeo log', name: 'Lutra',
    text: 'Aplica LUTs e cor em vários vídeos de uma vez. Detecta footage log sozinho e exporta com AVFoundation e Metal no iPhone.',
    href: 'https://github.com/Gwin14/Lutra-lut-applier', linkText: 'Ver o código do Lutra',
    screen: <div className="at-rise to-edge" style={{ ['--w' as string]: '460px', ['--ax' as string]: '48px', ['--ay' as string]: '48px' }} dangerouslySetInnerHTML={{ __html: lutraCode }} />,
  },
  {
    id: 'click', label: 'Treinar contra phishing', name: 'Click! Click Here!',
    text: 'Jogo em Godot em que você é o analista de TI de uma empresa e decide quais emails e pedidos de acesso são golpes.',
    href: 'https://gwin14.github.io/Click_Click_Here/Index.html', linkText: 'Jogar no navegador',
    screen: <div className="at-corner" style={{ ['--ax' as string]: '48px', ['--ay' as string]: '48px' }}><img className="tab-art" src="shots/clickclick-icon.jpg" alt="Arte do jogo Click! Click Here!: um analista lendo um email diante de servidores" loading="lazy" width={512} height={512} /></div>,
  },
]

function Apps() {
  return (
    <section className="section ground-inverse" id="apps" aria-labelledby="apps-h" data-moment="iris-opens" data-moment-opts='{"from": "base"}'>
      <div className="wrap">
        <div className="grid grid--top">
          <div className="span-5">
            <div className="section-head">
              <h2 id="apps-h">Apps para iPhone e Android. <span className="muted">Expo, React Native e código nativo.</span></h2>
            </div>
            <div className="tabs" role="tablist" aria-label="Apps">
              {tabs.map((t, i) => (
                <button key={t.id} className="tab" role="tab" id={`tab-${t.id}`} aria-selected={i === 0} aria-controls={`panel-${t.id} screen-${t.id}`} tabIndex={i === 0 ? 0 : -1} type="button">{t.label}</button>
              ))}
            </div>
            {tabs.map((t, i) => (
              <div key={t.id} className="tabpanel" role="tabpanel" id={`panel-${t.id}`} aria-labelledby={`tab-${t.id}`} hidden={i !== 0}>
                <h3>{t.name}</h3>
                <p>{t.text}</p>
                <a className="link" href={t.href} target="_blank" rel="noopener">{t.linkText}</a>
              </div>
            ))}
          </div>
          <div className="frame frame--split frame--tall span-6 start-7">
            <div className="stage stage--fade-br">
              {tabs.map((t, i) => (
                <div key={t.id} id={`screen-${t.id}`} className="tab-screen" hidden={i !== 0}>{t.screen}</div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

/* ───────────────────────── windows: split-text-left ───────────────────────── */

function Windows() {
  return (
    <section className="section" id="windows" aria-labelledby="windows-h">
      <div className="wrap">
        <div className="grid grid--top">
          <div className="span-5 stack-6">
            <h2 id="windows-h">Programas para Windows</h2>
            <p className="t-lead">O RoboBackup agenda cópias de segurança com o Robocopy por trás de uma tela em português. O Teclado PDV bloqueia Alt, Ctrl, Windows e Esc nos caixas do mercado.</p>
            <ul className="facts">
              <li><span className="muted">RoboBackup</span> Rust e Tauri, instalador de 4,1 MB</li>
              <li><span className="muted">Teclado PDV</span> C# para Windows 7, 10 e 11</li>
            </ul>
            <a className="link" href="https://gwin14.github.io/Robocopy-GUI/" target="_blank" rel="noopener">Baixar o RoboBackup</a>
          </div>
          <div className="frame frame--split frame--tall span-6 start-7">
            <div className="stage stage--fade-br">
              <div className="at-corner to-edge" style={{ ['--ax' as string]: '56px', ['--ay' as string]: '56px' }}>
                <img className="win-shot" src="shots/robobackup-card.jpg" alt="Página de download do RoboBackup com os passos de instalação" loading="lazy" width={600} height={720} />
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

/* ───────────────────────── tools: hub diagram ───────────────────────── */

const tools: [string, string][] = [
  ['Web', 'React, Next.js, TypeScript, Tailwind e Sanity'],
  ['Mobile', 'Expo, React Native, Swift e Kotlin'],
  ['Back-end', 'Node.js, Django, Spring Boot, Supabase e PostgreSQL'],
  ['Desktop e jogos', 'Rust com Tauri, C#, Godot e Unity'],
]

function Ferramentas() {
  return (
    <section className="section" id="ferramentas" aria-labelledby="ferramentas-h">
      <div className="wrap">
        <div className="section-head">
          <h2 id="ferramentas-h">Ferramentas para web, mobile e Windows</h2>
        </div>
        <ul className="grid tool-cols">
          {tools.map(([k, v]) => (
            <li key={k} className="span-3"><span className="t-card">{k}</span><p>{v}</p></li>
          ))}
        </ul>
        <div className="frame frame--tools">
          <div className="dg" data-diagram data-dg-still data-icon-base="assets/icons">
            <script type="application/json" dangerouslySetInnerHTML={{ __html: stackDiagram }} />
          </div>
        </div>
      </div>
    </section>
  )
}

/* ───────────────────────── experience ───────────────────────── */

function Experiencia() {
  return (
    <section className="section" id="experiencia" aria-labelledby="experiencia-h">
      <div className="wrap">
        <div className="section-head">
          <h2 id="experiencia-h">Experiência e formação</h2>
        </div>
        <div className="grid cv-grid">
          <div className="span-4">
            <p className="t-label muted cv-head">Experiência</p>
            <ul className="rows cv">
              <li><span className="rows__name">TI · Santos Supermercados</span><span className="rows__value">2024 até hoje</span><p>Computadores, impressoras, rede e programas internos das unidades.</p></li>
              <li><span className="rows__name">Designer de estampas · Kharitas</span><span className="rows__value">2023 a 2024</span><p>Artes para sublimação no Corel Draw, canecas e atendimento.</p></li>
              <li><span className="rows__name">Copeiro · Hotel Pousada Santos</span><span className="rows__value">2022 a 2023</span><p>Serviço de copa e atendimento interno.</p></li>
            </ul>
          </div>
          <div className="span-4">
            <p className="t-label muted cv-head">Formação</p>
            <ul className="rows cv">
              <li><span className="rows__name">Análise e Desenvolvimento de Sistemas</span><span className="rows__value">2024 a 2026</span><p>Senac Santa Catarina</p></li>
              <li><span className="rows__name">Técnico em Jogos Digitais</span><span className="rows__value">2020 a 2022</span><p>Senac Santa Catarina</p></li>
              <li><span className="rows__name">Certificações</span><p>Modelagem de Software e Programação de Soluções Computacionais (Unisul), Hackatruck MakerSpace e inglês avançado (Rockfeller).</p></li>
            </ul>
          </div>
          <div className="frame frame--lit frame--cv span-4">
            <div className="stage stage--fade-br">
              <div className="at-rise to-edge fit" style={{ ['--ax' as string]: '24px', ['--ay' as string]: '32px' }} data-ui-loop dangerouslySetInnerHTML={{ __html: cvCode }} />
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

export function Main() {
  return (
    <>
      <Hero />
      <Atendimento />
      <Sites />
      <Statement />
      <Apps />
      <Windows />
      <Ferramentas />
      <Experiencia />
    </>
  )
}

/* ───────────────────────── footer.closing ───────────────────────── */

export function Footer() {
  const year = 2026
  return (
    <div className="wrap">
      <div className="closing__cta close--word">
        <div className="section-head--split">
          <div>
            <h2 id="close-h">Vamos conversar sobre o seu projeto</h2>
            <p className="t-lead close-contact">
              <CopyEmail email={EMAIL} />
              <a className="link" href="https://wa.me/5548984505685" target="_blank" rel="noopener">(48) 98450-5685 no WhatsApp</a>
            </p>
          </div>
          <a className="btn btn--primary" href={MAILTO}>{MAIN_ACTION}<Arrow /></a>
        </div>
        <p className="close__word" aria-hidden="true">Fábio Santos</p>
      </div>
      <div className="closing__links">
        <div className="grid">
          <div className="span-4 stack-4">
            <a className="nav__logo" href="#top">Fábio Santos</a>
            <p className="footer__lede">Sites, apps e sistemas feitos em Florianópolis.</p>
          </div>
          <div className="span-2 footer__col"><h3>Projetos</h3><ul><li><a href="#atendimento">Omnicat</a></li><li><a href="#sites">Sites</a></li><li><a href="#windows">Windows</a></li></ul></div>
          <div className="span-2 footer__col"><h3>Apps</h3><ul><li><a href="#apps">Komorebi</a></li><li><a href="#apps">Hikari</a></li><li><a href="#apps">Lutra</a></li></ul></div>
          <div className="span-2 footer__col"><h3>Sobre</h3><ul><li><a href="#ferramentas">Ferramentas</a></li><li><a href="#experiencia">Experiência</a></li></ul></div>
          <div className="span-2 footer__col"><h3>Contato</h3><ul><li><a href="https://www.linkedin.com/in/fabio-santos14/" target="_blank" rel="noopener">LinkedIn</a></li><li><a href="https://github.com/Gwin14" target="_blank" rel="noopener">GitHub</a></li><li><a href="https://wa.me/5548984505685" target="_blank" rel="noopener">WhatsApp</a></li></ul></div>
        </div>
        <div className="footer__legal">
          <span>&copy; {year} Fábio Santos · Florianópolis, SC</span>
          <span className="t-small muted">Nomes e logos de produtos são marcas de seus donos.</span>
        </div>
      </div>
    </div>
  )
}
