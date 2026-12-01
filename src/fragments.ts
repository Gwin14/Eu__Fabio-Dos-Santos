// UI fragments from the design kit (public/assets/ui/<name>/fragment.html), rewritten to Fábio's
// own products. They stay plain HTML because the kit's ui.js animates them after the page loads.

const conv = [
  ['MD', 1, 'Marina Duarte', 'Entregam no sábado?', 'Com a IA', '', '2 min'],
  ['CB', 3, 'Caio Bastos', 'O pedido sai amanhã?', 'Com a IA', '', '6 min'],
  ['HP', 4, 'Helena Prado', 'Quero falar com um atendente', 'Precisa de você', 'is-you', '9 min'],
  ['RA', 2, 'Rafael Antunes', 'Troca de tamanho', 'Aberta', '', '14 min'],
  ['LM', 5, 'Luiza Moraes', 'Horário da loja no feriado', 'Resolvida', 'is-done', '21 min'],
  ['PS', 3, 'Pedro Siqueira', 'Segunda via do boleto', 'Resolvida', 'is-done', '27 min'],
  ['JC', 1, 'Júlia Carvalho', 'Aceitam Pix na entrega?', 'Resolvida', 'is-done', '33 min'],
  ['TR', 4, 'Tiago Rocha', 'Endereço de retirada', 'Resolvida', 'is-done', '41 min'],
  ['AN', 2, 'Ana Nunes', 'Prazo para Biguaçu', 'Resolvida', 'is-done', '52 min'],
  ['GF', 5, 'Gustavo Freitas', 'Cancelar o pedido 1042', 'Resolvida', 'is-done', '1 h'],
]

const ico = {
  inbox: '<svg class="ui-icon" viewBox="0 0 16 16"><path d="M2.5 9h3l1 1.5h3l1-1.5h3"/><path d="M2.5 9 4 3.5h8L13.5 9v3.5h-11z"/></svg>',
  me: '<svg class="ui-icon" viewBox="0 0 16 16"><circle cx="8" cy="6" r="2.5"/><path d="M3.5 13.5c.6-2.3 2.4-3.5 4.5-3.5s3.9 1.2 4.5 3.5"/></svg>',
  clock: '<svg class="ui-icon" viewBox="0 0 16 16"><circle cx="8" cy="8" r="5.5"/><path d="M8 5v3l2 1.5"/></svg>',
  check: '<svg class="ui-icon" viewBox="0 0 16 16"><path d="m3.5 8.4 2.8 2.8 6.2-6.4"/></svg>',
  search: '<svg class="ui-icon" viewBox="0 0 16 16"><circle cx="7" cy="7" r="4.5"/><path d="m10.5 10.5 3 3"/></svg>',
  doc: '<svg class="ui-icon" viewBox="0 0 16 16"><path d="M4 2.5h5l3 3v8H4z"/><path d="M9 2.5v3h3"/></svg>',
}

export const inboxWindow = `
<div class="ui ui-panel ui-win" data-ui="window" data-open="Aberta" data-work="Com a IA" data-done="Resolvida">
  <div class="ui-win__bar">
    <span class="ui-dots" aria-hidden="true"><i></i><i></i><i></i></span>
    <span class="ui-win__crumb">Omnicat <i>/</i> <b>Conversas</b></span>
    <span class="ui-spacer"></span>
    <span class="ui-win__search" aria-hidden="true">${ico.search}<span class="ui-win__ph">Buscar</span><span class="ui-kbd">/</span></span>
  </div>
  <div class="ui-win__body">
    <nav class="ui-win__side" aria-hidden="true">
      <span class="ui-win__nav is-on">${ico.inbox}Abertas<em>12</em></span>
      <span class="ui-win__nav">${ico.me}Minhas<em>3</em></span>
      <span class="ui-win__nav">${ico.clock}Sem dono<em>2</em></span>
      <span class="ui-win__nav">${ico.check}Encerradas</span>
      <span class="ui-win__label">Canais</span>
      <span class="ui-win__nav"><span class="ui-win__hash">#</span>WhatsApp</span>
      <span class="ui-win__nav"><span class="ui-win__hash">#</span>Instagram</span>
      <span class="ui-win__nav"><span class="ui-win__hash">#</span>Messenger</span>
      <span class="ui-win__nav"><span class="ui-win__hash">#</span>Chat do site</span>
    </nav>
    <div class="ui-win__main">
      <div class="ui-win__cols" aria-hidden="true"><span>Contato</span><span>Assunto</span><span>Status</span><span>Espera</span></div>
      <ul class="ui-win__rows">
        ${conv.map(([ini, tone, who, sub, st, cls, age]) => `<li class="ui-win__row" data-row><span class="ui-avatar" data-tone="${tone}">${ini}</span><span class="ui-win__who">${who}</span><span class="ui-win__sub">${sub}</span><span class="ui-win__st ${cls}" data-st>${st}</span><span class="ui-win__age">${age}</span></li>`).join('\n        ')}
      </ul>
    </div>
  </div>
</div>`

export const inboxChat = `
<div class="ui ui-panel ui-chat" data-ui="chat">
  <div class="ui-head">
    <span class="ui-agent" aria-hidden="true"></span>
    <div class="ui-title">Marina Duarte · WhatsApp</div>
    <span class="ui-chat__online">IA ativa</span>
    <span class="ui-spacer"></span>
  </div>
  <div class="ui-chat__body">
    <div class="ui-chat__day">Hoje, 14:32</div>
    <div class="ui-msg ui-msg--me" data-chat-q><span class="ui-msg__text">Oi! Vocês entregam no sábado? Quanto fica o frete para Pinheiros?</span></div>
    <div class="ui-msg ui-msg--bot" data-chat-a>
      <span class="ui-agent ui-msg__av" aria-hidden="true"></span>
      <span class="ui-msg__col">
        <span class="ui-chat__typing" aria-hidden="true"><i></i><i></i><i></i></span>
        <span class="ui-chat__answer">Oi, Marina! Entregamos aos sábados, das 9h às 14h. O frete para <b>Pinheiros é R$ 12,00</b>.</span>
        <span class="ui-chat__srcs"><span class="ui-chat__src">${ico.doc}Entregas e fretes</span><span class="ui-chat__src">${ico.doc}Horários</span></span>
      </span>
    </div>
    <div class="ui-msg ui-msg--me"><span class="ui-msg__text">Perfeito, vou fechar o pedido então.</span></div>
    <div class="ui-msg ui-msg--bot">
      <span class="ui-agent ui-msg__av" aria-hidden="true"></span>
      <span class="ui-msg__col"><span class="ui-chat__answer">Combinado. Se precisar de alguém da equipe, é só pedir que eu passo a conversa.</span></span>
    </div>
  </div>
  <div class="ui-chat__input"><span class="ui-chat__ph">Escreva uma mensagem</span><span class="ui-chat__send" aria-hidden="true"><svg viewBox="0 0 16 16" width="14" height="14"><path d="M8 13V3.5M3.8 7.5 8 3.3l4.2 4.2" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"/></svg></span></div>
</div>`

// Real excerpts: Hikari src/core/color/cube.ts and Lutra src/color/detect.ts (github.com/Gwin14)
export const hikariCode = `
<div class="ui ui-panel ui-code" data-ui="code">
  <div class="ui-code__tabs">
    <span class="ui-code__tab is-on"><i class="ui-code__lang">TS</i>cube.ts</span>
    <span class="ui-code__tab"><i class="ui-code__lang">SW</i>RenderEngine.swift</span>
    <span class="ui-spacer"></span>
    <span class="ui-chip ui-chip--plain ui-code__chip" data-code-chip>.cube</span>
  </div>
  <pre class="ui-code__pre"><code><span class="ui-code__ln" data-n="11"><span class="k">export function</span> <span class="f">parseCube</span>(text: <span class="k">string</span>): CubeLut {</span>
<span class="ui-code__ln" data-n="16">  <span class="k">for</span> (<span class="k">const</span> rawLine <span class="k">of</span> text.<span class="f">split</span>(<span class="c">/\\r?\\n/</span>)) {</span>
<span class="ui-code__ln" data-n="17">    <span class="k">const</span> line = rawLine.<span class="f">trim</span>();</span>
<span class="ui-code__ln" data-n="18" data-note="Ignora comentários e linhas vazias.">    <span class="k">if</span> (!line || line.<span class="f">startsWith</span>(<span class="c">'#'</span>)) <span class="k">continue</span>;</span>
<span class="ui-code__ln is-mark" data-n="21">    } <span class="k">else if</span> (<span class="c">/^LUT_3D_SIZE/i</span>.<span class="f">test</span>(line)) {</span>
<span class="ui-code__ln" data-n="22">      size = <span class="f">parseInt</span>(line.<span class="f">split</span>(<span class="c">/\\s+/</span>)[<span class="n">1</span>], <span class="n">10</span>);</span>
<span class="ui-code__ln" data-n="38" data-note="Recusa cubos fora de 2 a 128.">  <span class="k">if</span> (size &lt; <span class="n">2</span> || size &gt; <span class="n">128</span>) <span class="k">throw new</span> <span class="f">Error</span>(<span class="c">'Invalid LUT_3D_SIZE'</span>);</span>
<span class="ui-code__ln" data-n="40">  <span class="k">return</span> { title, size, domainMin, domainMax, data };</span></code></pre>
  <div class="ui-code__hint" data-code-hint><span class="ui-dot"></span><span data-code-text>Lê o tamanho do cubo 3D do arquivo .cube.</span></div>
</div>`

export const lutraCode = `
<div class="ui ui-panel ui-code" data-ui="code">
  <div class="ui-code__tabs">
    <span class="ui-code__tab is-on"><i class="ui-code__lang">TS</i>detect.ts</span>
    <span class="ui-code__tab"><i class="ui-code__lang">SW</i>MetalGrader.swift</span>
    <span class="ui-spacer"></span>
    <span class="ui-chip ui-chip--plain ui-code__chip" data-code-chip>log</span>
  </div>
  <pre class="ui-code__pre"><code><span class="ui-code__ln" data-n="48"><span class="k">export function</span> <span class="f">judgeLog</span>(stats: FrameStats): LogVerdict {</span>
<span class="ui-code__ln" data-n="49">  <span class="c">// Each cue scores 0..1; log footage usually hits all three.</span></span>
<span class="ui-code__ln is-mark" data-n="50">  <span class="k">const</span> liftedBlacks = <span class="f">clamp</span>((stats.p02 - <span class="n">0.04</span>) / <span class="n">0.08</span>);</span>
<span class="ui-code__ln" data-n="51">  <span class="k">const</span> tamedWhites = <span class="f">clamp</span>((<span class="n">0.92</span> - stats.p98) / <span class="n">0.15</span>);</span>
<span class="ui-code__ln" data-n="52" data-note="Footage log tem pouca saturação.">  <span class="k">const</span> lowSat = <span class="f">clamp</span>((<span class="n">0.32</span> - stats.meanSaturation) / <span class="n">0.18</span>);</span>
<span class="ui-code__ln" data-n="53">  <span class="k">const</span> range = stats.p98 - stats.p02;</span>
<span class="ui-code__ln" data-n="56" data-note="Acima de 0,55 o clipe é tratado como log.">  <span class="k">return</span> { isLog: confidence &gt;= <span class="n">0.55</span>, confidence, stats };</span>
<span class="ui-code__ln" data-n="57">}</span></code></pre>
  <div class="ui-code__hint" data-code-hint><span class="ui-dot"></span><span data-code-text>Pretos levantados indicam footage log.</span></div>
</div>`

export const stackDiagram = JSON.stringify({
  layout: 'hub',
  alt: 'As ferramentas que Fábio usa: React, Next.js, TypeScript, Expo, Node.js, Django, Supabase e Tauri.',
  center: { label: 'Fábio', icon: 'ui:code' },
  spokes: [
    { label: 'React', icon: 'react' },
    { label: 'Next.js', icon: 'nextjs' },
    { label: 'TypeScript', icon: 'typescript' },
    { label: 'Expo', icon: 'expo' },
    { label: 'Node.js', icon: 'nodejs' },
    { label: 'Django', icon: 'django' },
    { label: 'Supabase', icon: 'supabase' },
    { label: 'Tauri', icon: 'tauri' },
  ],
})

export const pathDiagram = JSON.stringify({
  layout: 'timeline',
  alt: 'O caminho de Fábio: técnico em jogos digitais em 2020, Kharitas em 2023, TI no Santos Supermercados em 2024 e Análise e Desenvolvimento de Sistemas até 2026.',
  steps: [
    { label: 'Técnico em jogos', sub: '2020', icon: 'godot' },
    { label: 'Hotel Pousada Santos', sub: '2022', icon: 'ui:coffee' },
    { label: 'Kharitas', sub: '2023', icon: 'ui:palette' },
    { label: 'TI no Santos', sub: '2024', icon: 'ui:server' },
    { label: 'ADS no Senac', sub: '2026', icon: 'ui:graduation-cap' },
  ],
})

export const cvCode = `
<div class="ui ui-panel ui-code" data-ui="code">
  <div class="ui-code__tabs">
    <span class="ui-code__tab is-on"><i class="ui-code__lang">TS</i>fabio.ts</span>
    <span class="ui-spacer"></span>
    <span class="ui-chip ui-chip--plain ui-code__chip" data-code-chip>Florianópolis</span>
  </div>
  <pre class="ui-code__pre"><code><span class="ui-code__ln" data-n="1"><span class="k">export const</span> fabio = {</span>
<span class="ui-code__ln" data-n="2">  cidade: <span class="c">'Florianópolis, SC'</span>,</span>
<span class="ui-code__ln is-mark" data-n="3">  trabalho: <span class="c">'Santos Supermercados'</span>,</span>
<span class="ui-code__ln" data-n="4" data-note="Formatura em 2026.">  curso: <span class="c">'ADS · Senac SC'</span>,</span>
<span class="ui-code__ln" data-n="5">  tecnico: <span class="c">'Jogos Digitais · Senac SC'</span>,</span>
<span class="ui-code__ln" data-n="6" data-note="Inglês avançado pela Rockfeller.">  idiomas: [<span class="c">'português'</span>, <span class="c">'inglês'</span>],</span>
<span class="ui-code__ln" data-n="7">  repositorios: <span class="n">54</span>,</span>
<span class="ui-code__ln" data-n="8">};</span></code></pre>
  <div class="ui-code__hint" data-code-hint><span class="ui-dot"></span><span data-code-text>Na TI do Santos desde julho de 2024.</span></div>
</div>`
