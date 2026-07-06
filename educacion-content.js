const ARTICLE_CONTENT = {
  'que-es-un-cedear': {
    intro: `
      <p>Si alguna vez escuchaste la palabra <strong>"CEDEAR"</strong> pero no sabés exactamente qué significa, esta guía es para vos. En pocos minutos vas a entender qué son, cómo funcionan y por qué se convirtieron en una de las herramientas favoritas de los inversores argentinos para cuidar sus pesos.</p>

      <div class="callout">
        <div class="callout-title"><i data-lucide="info" class="w-4 h-4"></i> En una frase</div>
        <p class="mb-0">Un CEDEAR es un certificado que comprás en pesos en Argentina y que <strong>representa una acción de una empresa extranjera</strong> (como Apple, Tesla o Coca-Cola).</p>
      </div>

      <h2><i data-lucide="help-circle" class="w-5 h-5 text-indigo-400"></i> ¿Qué significa CEDEAR?</h2>
      <p>La sigla viene de <strong>Certificado de Depósito Argentino</strong>. Básicamente es un papel (hoy digital) emitido por un banco local —normalmente Banco Comafi o Caja de Valores— que "envuelve" una acción extranjera y te permite comprarla operando directamente en el mercado argentino, en pesos.</p>

      <h2><i data-lucide="zap" class="w-5 h-5 text-amber-400"></i> ¿Cómo funciona?</h2>
      <p>Miralo con este esquema simplificado:</p>

      <div class="chart-svg-container">
        <svg viewBox="0 0 600 260" xmlns="http://www.w3.org/2000/svg" font-family="Inter, sans-serif">
          <rect width="600" height="260" fill="transparent"/>
          <rect x="20" y="50" width="180" height="160" rx="12" fill="#1e293b" stroke="#334155" stroke-width="2"/>
          <text x="110" y="80" text-anchor="middle" fill="#f1f5f9" font-size="14" font-weight="700"> Wall Street</text>
          <text x="110" y="105" text-anchor="middle" fill="#94a3b8" font-size="11">1 acción Apple</text>
          <text x="110" y="125" text-anchor="middle" fill="#10b981" font-size="13" font-weight="700">u$s 240</text>
          <text x="110" y="155" text-anchor="middle" fill="#64748b" font-size="10">Cotización real</text>
          <text x="110" y="170" text-anchor="middle" fill="#64748b" font-size="10">en NYSE</text>
          <path d="M 200 130 L 280 130" stroke="#6366f1" stroke-width="3" fill="none" marker-end="url(#arrow)"/>
          <defs>
            <marker id="arrow" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
              <path d="M 0 0 L 10 5 L 0 10 z" fill="#6366f1"/>
            </marker>
          </defs>
          <rect x="280" y="50" width="180" height="160" rx="12" fill="#312e81" stroke="#6366f1" stroke-width="2"/>
          <text x="370" y="80" text-anchor="middle" fill="#f1f5f9" font-size="14" font-weight="700"> Emisor Local</text>
          <text x="370" y="105" text-anchor="middle" fill="#94a3b8" font-size="11">(Comafi / Caja Valores)</text>
          <text x="370" y="135" text-anchor="middle" fill="#a5b4fc" font-size="12" font-weight="600">"Envuelve"</text>
          <text x="370" y="155" text-anchor="middle" fill="#a5b4fc" font-size="12" font-weight="600">la acción</text>
          <text x="370" y="180" text-anchor="middle" fill="#64748b" font-size="10">Ratio: 1 acción =</text>
          <text x="370" y="195" text-anchor="middle" fill="#818cf8" font-size="13" font-weight="700">20 CEDEARs</text>
          <path d="M 460 130 L 540 130" stroke="#10b981" stroke-width="3" fill="none" marker-end="url(#arrow2)"/>
          <defs>
            <marker id="arrow2" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
              <path d="M 0 0 L 10 5 L 0 10 z" fill="#10b981"/>
            </marker>
          </defs>
          <rect x="540" y="50" width="180" height="160" rx="12" fill="#065f46" stroke="#10b981" stroke-width="2" transform="translate(-100, 0)"/>
          <text x="540" y="80" text-anchor="middle" fill="#f1f5f9" font-size="14" font-weight="700"> Argentina</text>
          <text x="540" y="105" text-anchor="middle" fill="#94a3b8" font-size="11">Vos comprás</text>
          <text x="540" y="125" text-anchor="middle" fill="#10b981" font-size="13" font-weight="700">CEDEAR AAPL</text>
          <text x="540" y="155" text-anchor="middle" fill="#64748b" font-size="10">En pesos, en BYMA,</text>
          <text x="540" y="170" text-anchor="middle" fill="#64748b" font-size="10">con tu broker local</text>
          <text x="300" y="245" text-anchor="middle" fill="#64748b" font-size="10">Cada CEDEAR representa una fracción de la acción extranjera.</text>
        </svg>
      </div>

      <h2><i data-lucide="star" class="w-5 h-5 text-amber-400"></i> Ventajas principales</h2>
      <ul>
        <li><strong>Dolarización natural:</strong> Como el CEDEAR está atado al precio de la acción en dólares, si el dólar sube en Argentina, el CEDEAR también sube.</li>
        <li><strong>Acceso a grandes empresas:</strong> Podés ser "dueño" de Apple, Tesla, Microsoft, Amazon, Coca-Cola, etc., operando 100% en pesos.</li>
        <li><strong>Sin trámites en el exterior:</strong> No necesitás abrir cuenta en un broker internacional.</li>
        <li><strong>Liquidez:</strong> Se compran y venden igual que una acción argentina en BYMA.</li>
        <li><strong>Cobro de dividendos:</strong> Si la empresa reparte, vos también cobrás (en pesos al tipo de cambio del día).</li>
      </ul>

      <h2><i data-lucide="calculator" class="w-5 h-5 text-emerald-400"></i> ¿Qué es el ratio de conversión?</h2>
      <p>Cada CEDEAR representa una <strong>fracción</strong> de la acción original. Esa fracción se llama <strong>ratio</strong>. Por ejemplo:</p>
      <ul>
        <li><strong>AAPL</strong> tiene ratio <code>20:1</code> → necesitás 20 CEDEARs para equivaler a 1 acción real de Apple.</li>
        <li><strong>TSLA</strong> tiene ratio <code>15:1</code> → 15 CEDEARs = 1 acción real de Tesla.</li>
        <li><strong>KO</strong> tiene ratio <code>5:1</code> → 5 CEDEARs = 1 acción real de Coca-Cola.</li>
      </ul>
      <p>Esto permite que puedas invertir montos pequeños sin tener que comprar una acción entera (que puede costar miles de dólares).</p>

      <h2><i data-lucide="trending-up" class="w-5 h-5 text-emerald-400"></i> Evolución histórica de un CEDEAR vs dólar</h2>
      <p>Este gráfico muestra por qué los CEDEARs son una excelente cobertura: siguen al dólar y además se mueven con el precio de la acción.</p>

      <div class="chart-svg-container">
        <svg viewBox="0 0 600 280" xmlns="http://www.w3.org/2000/svg" font-family="Inter, sans-serif">
          <line x1="60" y1="30" x2="60" y2="230" stroke="#475569" stroke-width="1"/>
          <line x1="60" y1="230" x2="580" y2="230" stroke="#475569" stroke-width="1"/>
          <line x1="60" y1="80" x2="580" y2="80" stroke="#1e293b" stroke-width="1" stroke-dasharray="3,3"/>
          <line x1="60" y1="130" x2="580" y2="130" stroke="#1e293b" stroke-width="1" stroke-dasharray="3,3"/>
          <line x1="60" y1="180" x2="580" y2="180" stroke="#1e293b" stroke-width="1" stroke-dasharray="3,3"/>
          <text x="50" y="35" text-anchor="end" fill="#64748b" font-size="10">Alto</text>
          <text x="50" y="135" text-anchor="end" fill="#64748b" font-size="10">Medio</text>
          <text x="50" y="235" text-anchor="end" fill="#64748b" font-size="10">Bajo</text>
          <text x="80" y="250" fill="#64748b" font-size="10">2020</text>
          <text x="200" y="250" fill="#64748b" font-size="10">2021</text>
          <text x="320" y="250" fill="#64748b" font-size="10">2022</text>
          <text x="440" y="250" fill="#64748b" font-size="10">2023</text>
          <text x="560" y="250" fill="#64748b" font-size="10">2024</text>
          <polyline points="80,180 140,165 200,160 260,155 320,150 380,135 440,120 500,100 560,85" stroke="#38bdf8" stroke-width="2.5" fill="none" stroke-linejoin="round"/>
          <polyline points="80,190 140,155 200,140 260,125 320,145 380,100 440,85 500,65 560,50" stroke="#10b981" stroke-width="3" fill="none" stroke-linejoin="round"/>
          <polyline points="80,190 140,155 200,140 260,125 320,145 380,100 440,85 500,65 560,50 560,230 80,230" fill="#10b981" fill-opacity="0.12" stroke="none"/>
          <g transform="translate(380, 30)">
            <rect x="0" y="0" width="180" height="50" fill="#0f172a" stroke="#1e293b" rx="8"/>
            <line x1="10" y1="18" x2="30" y2="18" stroke="#38bdf8" stroke-width="2.5"/>
            <text x="35" y="22" fill="#cbd5e1" font-size="10">Dólar CCL</text>
            <line x1="10" y1="38" x2="30" y2="38" stroke="#10b981" stroke-width="3"/>
            <text x="35" y="42" fill="#cbd5e1" font-size="10">CEDEAR (ej. AAPL)</text>
          </g>
          <text x="300" y="18" text-anchor="middle" fill="#f1f5f9" font-size="12" font-weight="700">CEDEAR vs Dólar CCL (Evolución 2020-2024)</text>
        </svg>
      </div>

      <blockquote>
        La línea verde (CEDEAR) tiende a seguir a la línea azul (dólar CCL), pero además incorpora el movimiento de la acción en Wall Street. Por eso <strong>históricamente rinde más que solo comprar dólares</strong>.
      </blockquote>

      <h2><i data-lucide="alert-triangle" class="w-5 h-5 text-amber-400"></i> Riesgos a tener en cuenta</h2>
      <ul>
        <li><strong>Riesgo de mercado:</strong> Si la acción en EE.UU. cae, el CEDEAR también.</li>
        <li><strong>Riesgo cambiario:</strong> Si el dólar baja (poco común en Argentina), el CEDEAR baja.</li>
        <li><strong>Riesgo de liquidez:</strong> Algunas ONs o CEDEARs muy pequeños pueden ser difíciles de vender rápido.</li>
      </ul>

      <div class="callout" style="border-left-color: #10b981; background: rgba(16, 185, 129, 0.08);">
        <div class="callout-title" style="color: #10b981;"><i data-lucide="check-circle" class="w-4 h-4"></i> Resumen</div>
        <p class="mb-0">Un CEDEAR es la forma más simple, barata y segura de dolarizarte e invertir en empresas globales desde Argentina, operando en pesos y con tu broker local. ¡Ya sabés lo básico para empezar!</p>
      </div>
    `
  },
  'ratios-de-conversion': {
    intro: `
      <p>El <strong>ratio de conversión</strong> es la relación entre un CEDEAR y la acción extranjera que representa. Es el número que te dice "cuántos CEDEARs equivalen a una acción real".</p>
      <h2>Ejemplos reales</h2>
      <ul>
        <li><strong>AAPL 20:1</strong> → 20 CEDEARs = 1 acción de Apple</li>
        <li><strong>TSLA 15:1</strong> → 15 CEDEARs = 1 acción de Tesla</li>
        <li><strong>AMZN 144:1</strong> → 144 CEDEARs = 1 acción de Amazon</li>
        <li><strong>KO 5:1</strong> → 5 CEDEARs = 1 acción de Coca-Cola</li>
      </ul>
      <h2>¿Por qué importan los ratios?</h2>
      <p>Un ratio alto significa que cada CEDEAR vale <strong>poco</strong> en pesos, ideal para montos chicos. Un ratio bajo significa que cada CEDEAR ya cuesta <strong>mucho</strong> en pesos.</p>
      <p>Los ratios <strong>pueden cambiar</strong>: cuando una acción sube mucho de precio, el emisor puede hacer un "split" del CEDEAR para que siga siendo accesible.</p>
      <p>En AR-CEDEAR Terminal podés <strong>modificar el ratio manualmente</strong> desde la pantalla principal si detectás que cambió el oficial.</p>
    `
  },
  'dolares-ccl-mep': {
    intro: `
      <p>En Argentina hay varios "dólares". Los dos más importantes para quien invierte en CEDEARs son el <strong>CCL</strong> y el <strong>MEP</strong>.</p>
      <h2>Dólar MEP (Bolsa)</h2>
      <p>Se compra vendiendo un bono en pesos y comprándolo en dólares <strong>el mismo día</strong>. Es la forma más rápida y simple.</p>
      <h2>Dólar CCL (Contado con Liquidación)</h2>
      <p>Similar al MEP, pero la operación tarda <strong>2 días hábiles</strong> en liquidarse. Se usa cuando querés mover los dólares al exterior.</p>
      <h2>¿Cuál importa para CEDEARs?</h2>
      <p>El <strong>CCL</strong>, porque los CEDEARs representan acciones en EE.UU. Por eso AR-CEDEAR muestra el CCL implícito de cada activo: si el CCL implícito está lejos del CCL oficial, hay oportunidad de arbitraje.</p>
    `
  },
  'que-es-una-obligacion-negociable': {
    intro: `
      <p>Una <strong>Obligación Negociable (ON)</strong> es deuda emitida por una empresa. Cuando vos comprás una ON, en lugar de convertirte en socio como pasa con una acción, te convertís en <strong>acreedor</strong> de la compañía.</p>

      <div class="callout">
        <div class="callout-title"><i data-lucide="landmark" class="w-4 h-4"></i> Idea clave</div>
        <p class="mb-0">Comprar una ON es, en términos simples, <strong>prestarle plata a una empresa</strong> a cambio de cobrar intereses (cupones) y recuperar tu capital en una fecha futura.</p>
      </div>

      <h2><i data-lucide="file-text" class="w-5 h-5 text-emerald-400"></i> ¿Cómo funciona una ON?</h2>
      <p>La empresa emite deuda para financiar proyectos, refinanciar vencimientos o ampliar operaciones. El inversor compra esa deuda y, a cambio, recibe:</p>
      <ul>
        <li><strong>Intereses periódicos</strong> (llamados cupones), normalmente trimestrales o semestrales.</li>
        <li><strong>Amortización del capital</strong> al vencimiento o en cuotas, según el prospecto.</li>
        <li>Una renta que suele estar <strong>denominada en dólares</strong> o vinculada a tasas locales.</li>
      </ul>

      <h2><i data-lucide="scale" class="w-5 h-5 text-indigo-400"></i> Diferencia entre ON, CEDEAR y Bono Soberano</h2>
      <ul>
        <li><strong>CEDEAR:</strong> te da exposición a una acción extranjera y su precio depende del mercado + dólar.</li>
        <li><strong>ON:</strong> es deuda privada de una empresa; lo importante son la tasa, el riesgo crediticio y el calendario de pagos.</li>
        <li><strong>Bono Soberano:</strong> es deuda emitida por el Estado, no por una compañía.</li>
      </ul>

      <div class="chart-svg-container">
        <svg viewBox="0 0 620 260" xmlns="http://www.w3.org/2000/svg" font-family="Inter, sans-serif">
          <rect width="620" height="260" fill="transparent"/>
          <rect x="20" y="40" width="170" height="160" rx="12" fill="#1e293b" stroke="#334155" stroke-width="2"/>
          <text x="105" y="70" text-anchor="middle" fill="#f1f5f9" font-size="14" font-weight="700">Empresa</text>
          <text x="105" y="95" text-anchor="middle" fill="#94a3b8" font-size="11">Necesita financiamiento</text>
          <text x="105" y="125" text-anchor="middle" fill="#10b981" font-size="13" font-weight="700">Emite ON</text>
          <text x="105" y="150" text-anchor="middle" fill="#64748b" font-size="10">Promete pagar</text>
          <text x="105" y="165" text-anchor="middle" fill="#64748b" font-size="10">interés + capital</text>
          <path d="M 190 120 L 295 120" stroke="#6366f1" stroke-width="3" fill="none" marker-end="url(#a1)"/>
          <defs>
            <marker id="a1" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
              <path d="M 0 0 L 10 5 L 0 10 z" fill="#6366f1"/>
            </marker>
          </defs>
          <text x="242" y="110" text-anchor="middle" fill="#818cf8" font-size="10">Título de deuda</text>
          <rect x="295" y="40" width="170" height="160" rx="12" fill="#312e81" stroke="#6366f1" stroke-width="2"/>
          <text x="380" y="70" text-anchor="middle" fill="#f1f5f9" font-size="14" font-weight="700">Inversor</text>
          <text x="380" y="95" text-anchor="middle" fill="#94a3b8" font-size="11">Compra la ON</text>
          <text x="380" y="125" text-anchor="middle" fill="#a5b4fc" font-size="13" font-weight="700">Presta capital</text>
          <text x="380" y="150" text-anchor="middle" fill="#64748b" font-size="10">Es acreedor,</text>
          <text x="380" y="165" text-anchor="middle" fill="#64748b" font-size="10">no socio</text>
          <path d="M 465 120 L 570 120" stroke="#10b981" stroke-width="3" fill="none" marker-end="url(#a2)"/>
          <defs>
            <marker id="a2" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
              <path d="M 0 0 L 10 5 L 0 10 z" fill="#10b981"/>
            </marker>
          </defs>
          <text x="517" y="110" text-anchor="middle" fill="#10b981" font-size="10">Flujo de pagos</text>
          <rect x="570" y="40" width="170" height="160" rx="12" fill="#065f46" stroke="#10b981" stroke-width="2" transform="translate(-120,0)"/>
          <text x="535" y="70" text-anchor="middle" fill="#f1f5f9" font-size="14" font-weight="700">Calendario</text>
          <text x="535" y="95" text-anchor="middle" fill="#94a3b8" font-size="11">Cupón y vencimiento</text>
          <text x="535" y="125" text-anchor="middle" fill="#10b981" font-size="13" font-weight="700">Intereses</text>
          <text x="535" y="150" text-anchor="middle" fill="#64748b" font-size="10">+ amortización</text>
          <text x="535" y="165" text-anchor="middle" fill="#64748b" font-size="10">según prospecto</text>
        </svg>
      </div>

      <h2><i data-lucide="shield" class="w-5 h-5 text-amber-400"></i> ¿Qué mirar antes de comprar una ON?</h2>
      <ul>
        <li><strong>Emisor:</strong> qué tan sólida es la empresa.</li>
        <li><strong>Tasa del cupón:</strong> cuánto paga de interés.</li>
        <li><strong>Vencimiento:</strong> cuándo recuperás el capital.</li>
        <li><strong>Moneda:</strong> si paga en dólares, pesos o dólar linked.</li>
        <li><strong>Liquidez:</strong> si tiene volumen suficiente para entrar y salir fácil.</li>
      </ul>

      <blockquote>
        Las ON son muy buscadas por quienes quieren construir un flujo de fondos en dólares sin abrir una cuenta afuera.
      </blockquote>

      <div class="callout" style="border-left-color:#10b981;background:rgba(16,185,129,0.08);">
        <div class="callout-title" style="color:#10b981;"><i data-lucide="check-circle" class="w-4 h-4"></i> Resumen</div>
        <p class="mb-0">Una ON es deuda corporativa. Si confiás en la empresa emisora, podés cobrar cupones periódicos y recuperar capital al vencimiento, generalmente con una lógica más previsible que la renta variable.</p>
      </div>
    `
  },
  'interes-compuesto': {
    intro: `
      <p>El <strong>interés compuesto</strong> es una de las ideas más poderosas de las finanzas. Su magia está en algo muy simple: <strong>ganar intereses sobre intereses</strong>.</p>

      <div class="callout">
        <div class="callout-title"><i data-lucide="sparkles" class="w-4 h-4"></i> La idea central</div>
        <p class="mb-0">No crece solo tu capital inicial. También crecen las ganancias que reinvertiste antes. Con el tiempo, eso genera un efecto "bola de nieve".</p>
      </div>

      <h2><i data-lucide="repeat" class="w-5 h-5 text-indigo-400"></i> ¿Cómo funciona?</h2>
      <p>Imaginá que invertís <strong>$100.000</strong> a una tasa anual del <strong>10%</strong> y reinvertís todo:</p>
      <ul>
        <li><strong>Año 1:</strong> pasás a tener $110.000</li>
        <li><strong>Año 2:</strong> el 10% ya no se calcula sobre 100.000, sino sobre 110.000 → $121.000</li>
        <li><strong>Año 3:</strong> el 10% se calcula sobre 121.000 → $133.100</li>
      </ul>
      <p>La diferencia con el interés simple es que acá el capital base va creciendo todo el tiempo.</p>

      <div class="chart-svg-container">
        <svg viewBox="0 0 620 290" xmlns="http://www.w3.org/2000/svg" font-family="Inter, sans-serif">
          <line x1="60" y1="30" x2="60" y2="240" stroke="#475569" stroke-width="1"/>
          <line x1="60" y1="240" x2="590" y2="240" stroke="#475569" stroke-width="1"/>
          <text x="50" y="35" text-anchor="end" fill="#64748b" font-size="10">140k</text>
          <text x="50" y="105" text-anchor="end" fill="#64748b" font-size="10">120k</text>
          <text x="50" y="175" text-anchor="end" fill="#64748b" font-size="10">100k</text>
          <text x="80" y="260" fill="#64748b" font-size="10">Inicio</text>
          <text x="200" y="260" fill="#64748b" font-size="10">Año 1</text>
          <text x="320" y="260" fill="#64748b" font-size="10">Año 2</text>
          <text x="440" y="260" fill="#64748b" font-size="10">Año 3</text>
          <text x="540" y="260" fill="#64748b" font-size="10">Año 4</text>
          <polyline points="80,180 200,162 320,144 440,126 540,108" stroke="#38bdf8" stroke-width="2.5" fill="none"/>
          <polyline points="80,180 200,160 320,138 440,112 540,82" stroke="#10b981" stroke-width="3" fill="none"/>
          <polyline points="80,180 200,160 320,138 440,112 540,82 540,240 80,240" fill="#10b981" fill-opacity="0.10" stroke="none"/>
          <g transform="translate(355,32)">
            <rect x="0" y="0" width="200" height="48" rx="8" fill="#0f172a" stroke="#1e293b"/>
            <line x1="12" y1="16" x2="32" y2="16" stroke="#38bdf8" stroke-width="2.5"/>
            <text x="38" y="20" fill="#cbd5e1" font-size="10">Interés simple</text>
            <line x1="12" y1="34" x2="32" y2="34" stroke="#10b981" stroke-width="3"/>
            <text x="38" y="38" fill="#cbd5e1" font-size="10">Interés compuesto</text>
          </g>
        </svg>
      </div>

      <h2><i data-lucide="clock-3" class="w-5 h-5 text-amber-400"></i> La variable más importante: el tiempo</h2>
      <p>La tasa importa, pero el <strong>tiempo</strong> importa todavía más. Cuanto antes empieces a invertir, más años tiene tu dinero para acumular ganancias sobre ganancias.</p>

      <h2><i data-lucide="coins" class="w-5 h-5 text-emerald-400"></i> ¿Dónde se aplica?</h2>
      <ul>
        <li>Fondos comunes de inversión</li>
        <li>Plazos fijos renovados</li>
        <li>Bonos y ONs reinvirtiendo cupones</li>
        <li>Acciones o CEDEARs a largo plazo reinvirtiendo dividendos</li>
      </ul>

      <blockquote>
        El interés compuesto no premia al que acierta una vez. Premia al que ahorra, reinvierte y sostiene el hábito durante mucho tiempo.
      </blockquote>
    `
  },
  'cuando-empezar-a-invertir': {
    intro: `
      <p>La mayoría se hace esta pregunta como si hubiera que esperar una señal perfecta, un momento ideal o una gran suma de dinero. La realidad suele ser mucho más simple: <strong>el mejor momento para empezar a invertir fue ayer; el segundo mejor es hoy</strong>.</p>

      <h2><i data-lucide="play-circle" class="w-5 h-5 text-indigo-400"></i> ¿Hay que esperar a "tener mucho"?</h2>
      <p>No. Esperar a juntar una suma enorme suele ser la excusa más común para no arrancar. Hoy existen instrumentos que te permiten empezar con montos chicos y aprender mientras construís hábito.</p>
      <ul>
        <li>Podés comenzar comprando pocos CEDEARs.</li>
        <li>Podés armar un primer flujo con ONs pequeñas.</li>
        <li>Podés practicar con el objetivo de <strong>entender el proceso</strong>, no solo de ganar mucho al principio.</li>
      </ul>

      <div class="callout">
        <div class="callout-title"><i data-lucide="target" class="w-4 h-4"></i> La clave no es el monto</div>
        <p class="mb-0">Lo más importante al principio no es cuánto invertís, sino <strong>cuándo empezás y con qué constancia sostenés el hábito</strong>.</p>
      </div>

      <h2><i data-lucide="calendar-days" class="w-5 h-5 text-amber-400"></i> Tres señales de que ya podés empezar</h2>
      <ul>
        <li><strong>Tenés un pequeño fondo de emergencia</strong> o al menos no necesitás ese dinero en el muy corto plazo.</li>
        <li><strong>Entendés lo básico</strong> de lo que querés comprar: CEDEAR, ON, FCI, etc.</li>
        <li><strong>Podés pensar en meses o años</strong>, no solo en "qué pasa mañana".</li>
      </ul>

      <h2><i data-lucide="brain" class="w-5 h-5 text-emerald-400"></i> Empezar también sirve para aprender</h2>
      <p>Hay cosas que solo se entienden de verdad cuando ya compraste tu primer activo: cómo se mueve un precio, cómo reacciona tu emoción al ver subas y bajas, qué significa esperar, vender o sostener una posición.</p>
      <p>Por eso, invertir una suma pequeña puede ser una gran forma de educación financiera práctica.</p>

      <blockquote>
        Muchas personas esperan sentirse totalmente preparadas. Pero en inversión, la claridad muchas veces llega <strong>después de empezar</strong>, no antes.
      </blockquote>

      <h2><i data-lucide="shield-check" class="w-5 h-5 text-indigo-400"></i> Empezar bien es mejor que empezar grande</h2>
      <p>Antes de poner plata, definí algo simple:</p>
      <ul>
        <li>¿Quiero ahorrar en dólares?</li>
        <li>¿Quiero generar renta periódica?</li>
        <li>¿Quiero invertir a largo plazo?</li>
      </ul>
      <p>Cuando tenés claro el objetivo, elegir el instrumento adecuado se vuelve mucho más fácil.</p>
    `
  },
  'que-es-un-broker': {
    intro: `
      <p>Un <strong>broker</strong> es la empresa intermediaria que te conecta con el mercado financiero. Sin broker no podrías comprar CEDEARs, ONs, bonos o acciones desde tu cuenta.</p>

      <div class="callout">
        <div class="callout-title"><i data-lucide="building-2" class="w-4 h-4"></i> En términos simples</div>
        <p class="mb-0">El broker es como la "plataforma operativa" que recibe tu orden de compra o venta y la ejecuta dentro del mercado regulado.</p>
      </div>

      <h2><i data-lucide="workflow" class="w-5 h-5 text-indigo-400"></i> ¿Qué hace un broker?</h2>
      <ul>
        <li>Te abre una cuenta comitente.</li>
        <li>Te deja depositar pesos o dólares.</li>
        <li>Envía tus órdenes al mercado.</li>
        <li>Te muestra cartera, movimientos, precios y reportes.</li>
      </ul>

      <div class="chart-svg-container">
        <svg viewBox="0 0 620 240" xmlns="http://www.w3.org/2000/svg" font-family="Inter, sans-serif">
          <rect x="20" y="50" width="170" height="120" rx="12" fill="#1e293b" stroke="#334155" stroke-width="2"/>
          <text x="105" y="82" text-anchor="middle" fill="#f1f5f9" font-size="14" font-weight="700">Vos</text>
          <text x="105" y="108" text-anchor="middle" fill="#94a3b8" font-size="11">Elegís qué comprar</text>
          <text x="105" y="128" text-anchor="middle" fill="#94a3b8" font-size="11">y enviás la orden</text>
          <path d="M 190 110 L 295 110" stroke="#6366f1" stroke-width="3" fill="none" marker-end="url(#ab)"/>
          <defs>
            <marker id="ab" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
              <path d="M 0 0 L 10 5 L 0 10 z" fill="#6366f1"/>
            </marker>
          </defs>
          <rect x="295" y="50" width="170" height="120" rx="12" fill="#312e81" stroke="#6366f1" stroke-width="2"/>
          <text x="380" y="82" text-anchor="middle" fill="#f1f5f9" font-size="14" font-weight="700">Broker</text>
          <text x="380" y="108" text-anchor="middle" fill="#a5b4fc" font-size="11">Recibe la orden</text>
          <text x="380" y="128" text-anchor="middle" fill="#a5b4fc" font-size="11">y la envía al mercado</text>
          <path d="M 465 110 L 570 110" stroke="#10b981" stroke-width="3" fill="none" marker-end="url(#ac)"/>
          <defs>
            <marker id="ac" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
              <path d="M 0 0 L 10 5 L 0 10 z" fill="#10b981"/>
            </marker>
          </defs>
          <rect x="450" y="50" width="150" height="120" rx="12" fill="#065f46" stroke="#10b981" stroke-width="2"/>
          <text x="525" y="82" text-anchor="middle" fill="#f1f5f9" font-size="14" font-weight="700">Mercado</text>
          <text x="525" y="108" text-anchor="middle" fill="#94a3b8" font-size="11">BYMA / MAE</text>
          <text x="525" y="128" text-anchor="middle" fill="#94a3b8" font-size="11">Ejecuta la operación</text>
        </svg>
      </div>

      <h2><i data-lucide="lock" class="w-5 h-5 text-amber-400"></i> ¿Por qué es seguro operar con un broker?</h2>
      <p>Porque en Argentina los brokers regulados están supervisados por organismos oficiales y deben cumplir reglas estrictas.</p>
      <ul>
        <li><strong>CNV:</strong> Comisión Nacional de Valores.</li>
        <li><strong>BYMA / mercados:</strong> infraestructura regulada para negociación.</li>
        <li><strong>Cuentas comitentes separadas:</strong> tus activos no se mezclan con el patrimonio del broker.</li>
        <li><strong>Registros y trazabilidad:</strong> cada operación queda asentada.</li>
      </ul>

      <h2><i data-lucide="badge-check" class="w-5 h-5 text-emerald-400"></i> ¿Qué conviene mirar antes de abrir cuenta?</h2>
      <ul>
        <li>Que esté regulado y registrado.</li>
        <li>Comisiones razonables.</li>
        <li>App o web fácil de usar.</li>
        <li>Buena atención al cliente.</li>
        <li>Información clara de saldos, movimientos y costos.</li>
      </ul>

      <blockquote>
        Un broker no es quien "decide" por vos. Es la herramienta que te conecta de forma segura con el mercado. La decisión final siempre es tuya.
      </blockquote>
    `
  },
  'fondos-comunes-inversion': {
    intro: `
      <p>Un <strong>Fondo Común de Inversión (FCI)</strong> es un vehículo que reúne el dinero de muchos inversores para armar una cartera diversificada de activos. Vos comprás "cuotapartes" del fondo, no los activos directamente.</p>

      <div class="callout">
        <div class="callout-title"><i data-lucide="users" class="w-4 h-4"></i> Idea clave</div>
        <p class="mb-0">En un FCI, cientos o miles de personas invierten juntas. Un equipo profesional decide qué comprar y vender. Vos solo elegís el fondo que se adapta a tu perfil.</p>
      </div>

      <h2><i data-lucide="layers" class="w-5 h-5 text-indigo-400"></i> Tipos de FCI</h2>
      <ul>
        <li><strong>Renta Fija:</strong> invierten en bonos, ONs, letras. Bajo riesgo, rendimiento previsible.</li>
        <li><strong>Renta Variable:</strong> invierten en acciones y CEDEARs. Mayor riesgo, mayor potencial.</li>
        <li><strong>Mixtos:</strong> combinan renta fija y variable. Balanceados.</li>
        <li><strong>Money Market:</strong> activos de cortísimo plazo. Sirven como "cuenta remunerada".</li>
        <li><strong>Dólar linked / CER:</strong> ajustan por dólar o inflación.</li>
      </ul>

      <h2><i data-lucide="check-circle" class="w-5 h-5 text-emerald-400"></i> Ventajas</h2>
      <ul>
        <li><strong>Diversificación inmediata:</strong> con poco dinero accedés a una canasta de activos.</li>
        <li><strong>Gestión profesional:</strong> no necesitás investigar cada activo.</li>
        <li><strong>Liquidez diaria:</strong> podés rescatar tus cuotapartes cualquier día hábil.</li>
        <li><strong>Mínimos bajos:</strong> muchos fondos aceptan desde \$1.000 o u\$s 10.</li>
      </ul>

      <h2><i data-lucide="alert-triangle" class="w-5 h-5 text-amber-400"></i> Desventajas</h2>
      <ul>
        <li><strong>Comisiones:</strong> los fondos cobran honorarios de gestión (1-5% anual).</li>
        <li><strong>No elegís los activos:</strong> confiás en la decisión del equipo gestor.</li>
        <li><strong>Rentabilidad no garantizada:</strong> salvo los de money market, no hay tasa fija.</li>
      </ul>

      <h2><i data-lucide="trending-up" class="w-5 h-5 text-indigo-400"></i> FCI vs CEDEAR</h2>
      <p>En un CEDEAR elegís una <strong>empresa puntual</strong> (Apple, Tesla). En un FCI comprás una <strong>cartera administrada</strong>. No son excluyentes: muchos inversores usan ambos.</p>

      <blockquote>
        Los FCI son ideales para quien quiere invertir sin dedicarle tiempo al análisis diario. Los CEDEARs son mejores si querés controlar exactamente qué empresas tenés en tu cartera.
      </blockquote>

      <div class="callout" style="border-left-color:#10b981;background:rgba(16,185,129,0.08);">
        <div class="callout-title" style="color:#10b981;"><i data-lucide="check-circle" class="w-4 h-4"></i> Resumen</div>
        <p class="mb-0">Un FCI te da diversificación y gestión profesional con mínimos bajos. Ideal para empezar o para quienes prefieren un enfoque "manos libres".</p>
      </div>
    `
  },
  'impuestos-para-inversores': {
    intro: `
      <p>Invertir tiene costos ocultos si no contemplás los impuestos. En Argentina, los principales tributos que afectan a quienes operan CEDEARs y ONs son el Impuesto a las Ganancias y Bienes Personales.</p>

      <div class="callout" style="border-left-color:#f59e0b;background:rgba(245,158,11,0.08);">
        <div class="callout-title" style="color:#f59e0b;"><i data-lucide="scale" class="w-4 h-4"></i> Importante</div>
        <p class="mb-0">Esta es una guía general. Las leyes impositivas cambian y cada caso es particular. Siempre consultá con un contador de confianza.</p>
      </div>

      <h2><i data-lucide="receipt" class="w-5 h-5 text-indigo-400"></i> Impuesto a las Ganancias</h2>
      <p>La venta de CEDEARs y el cobro de cupones de ONs están alcanzados por Ganancias. Puntos clave:</p>
      <ul>
        <li><strong>CEDEARs:</strong> la ganancia por compra-venta tributa como "enajenación de valores". Existe un mínimo no imponible que se actualiza periódicamente.</li>
        <li><strong>Dividendos:</strong> los dividendos de CEDEARs están exentos de Ganancias para personas humanas.</li>
        <li><strong>ONs:</strong> los intereses (cupones) pagan Ganancias. La alícuota varía según el caso y el monto.</li>
      </ul>

      <h2><i data-lucide="building" class="w-5 h-5 text-amber-400"></i> Bienes Personales</h2>
      <p>Si tus activos totales superan el mínimo establecido por la ley, los CEDEARs y ONs se incluyen en la base imponible. Se declaran al valor de mercado al 31 de diciembre de cada año.</p>

      <h2><i data-lucide="file-text" class="w-5 h-5 text-emerald-400"></i> Consejos prácticos</h2>
      <ul>
        <li>Llevá un registro de todas tus operaciones: fecha, precio de compra, precio de venta, tipo de cambio usado.</li>
        <li>Las ONs en dólares declaradas en el exterior pueden requerir trámites adicionales ante la CNV.</li>
        <li>Si operás montos chicos, probablemente no llegues a los mínimos imponibles, pero igual conviene declarar.</li>
      </ul>

      <blockquote>
        No dejes que los impuestos sean excusa para no invertir. Pero tampoco los ignores: una buena planificación impositiva puede mejorar tu resultado final.
      </blockquote>
    `
  },
  'diversificacion-cartera': {
    intro: `
      <p>La <strong>diversificación</strong> es una de las reglas de oro de las finanzas. En criollo: <strong>no pongas todos los huevos en la misma canasta</strong>.</p>

      <div class="callout">
        <div class="callout-title"><i data-lucide="shield" class="w-4 h-4"></i> Por qué diversificar</div>
        <p class="mb-0">Si un activo se desploma, los otros pueden sostener tu cartera. La diversificación no elimina el riesgo, pero lo distribuye.</p>
      </div>

      <h2><i data-lucide="layers" class="w-5 h-5 text-indigo-400"></i> Tipos de diversificación</h2>
      <ul>
        <li><strong>Por instrumento:</strong> CEDEARs + ONs + FCI + bonos.</li>
        <li><strong>Por sector:</strong> tecnología, energía, consumo, finanzas.</li>
        <li><strong>Por geografía:</strong> Argentina (ONs, bonos) + EE.UU. (CEDEARs) + global.</li>
        <li><strong>Por moneda:</strong> pesos, dólar linked, dólar CCL.</li>
      </ul>

      <h2><i data-lucide="target" class="w-5 h-5 text-emerald-400"></i> Ejemplos según perfil</h2>
      <p><strong>Conservador:</strong> 70% ONs dólar + 20% FCI renta fija + 10% CEDEARs defensivos (KO, PG).</p>
      <p><strong>Moderado:</strong> 40% CEDEARs + 30% ONs + 20% FCI mixto + 10% liquidez.</p>
      <p><strong>Agresivo:</strong> 70% CEDEARs (AAPL, MSFT, TSLA, GOOGL) + 20% ONs + 10% FCI variable.</p>

      <h2><i data-lucide="refresh-cw" class="w-5 h-5 text-amber-400"></i> Rebalanceo</h2>
      <p>Con el tiempo, algunos activos rinden más que otros y tu cartera se desbalancea. Cada 6 o 12 meses, revisá y ajustá porcentajes para volver a tu perfil deseado.</p>

      <blockquote>
        La diversificación no asegura ganancias ni protege contra pérdidas, pero es la herramienta más efectiva para manejar el riesgo sin depender de "acertarle" a un solo activo.
      </blockquote>

      <div class="callout" style="border-left-color:#10b981;background:rgba(16,185,129,0.08);">
        <div class="callout-title" style="color:#10b981;"><i data-lucide="check-circle" class="w-4 h-4"></i> Regla simple</div>
        <p class="mb-0">Si tenés más del 20% de tu cartera en un solo activo, ya estás apostando fuerte. Diversificá.</p>
      </div>
    `
  },
  'guia-primer-inversion': {
    intro: `
      <p>Esta guía te lleva de <strong>cero a tu primera compra</strong> en el mercado argentino. Sin vueltas, paso a paso.</p>

      <h2><i data-lucide="file-text" class="w-5 h-5 text-indigo-400"></i> Paso 1: Elegí un broker</h2>
      <p>Necesitás una cuenta en un agente registrado. Algunos populares: Inviu, PPI, Balanz, IOL, Bull Market. Compará comisiones y decidí.</p>

      <h2><i data-lucide="upload" class="w-5 h-5 text-amber-400"></i> Paso 2: Acreditá fondos</h2>
      <p>Transferí pesos o dólares a tu cuenta comitente. Por lo general, la acreditación es inmediata en pesos y tarda 24-48hs en dólares.</p>

      <h2><i data-lucide="search" class="w-5 h-5 text-emerald-400"></i> Paso 3: Investigá</h2>
      <p>Usá AR-CEDEAR Terminal para ver precios, ratios, CCL implícito y comparar activos. Decidí qué comprar y a qué precio.</p>

      <h2><i data-lucide="shopping-cart" class="w-5 h-5 text-indigo-400"></i> Paso 4: Comprá</h2>
      <p>En la plataforma de tu broker, buscá el activo por ticker (ej: AAPL para Apple, TXAR para YPF ON) e ingresá una orden de compra. Podés poner precio límite o comprar a mercado.</p>

      <h2><i data-lucide="eye" class="w-5 h-5 text-amber-400"></i> Paso 5: Monitoreá</h2>
      <p>Usá AR-CEDEAR para seguir tus precios en tiempo real. No entres en pánico si baja: las inversiones son a mediano/largo plazo.</p>

      <div class="callout" style="border-left-color:#10b981;background:rgba(16,185,129,0.08);">
        <div class="callout-title" style="color:#10b981;"><i data-lucide="check-circle" class="w-4 h-4"></i> Checklist</div>
        <ul class="mb-0">
          <li>Cuenta de broker abierta</li>
          <li>Fondos acreditados</li>
          <li>Activo investigado en AR-CEDEAR</li>
          <li>Orden enviada y ejecutada</li>
          <li>Monitoreo semanal</li>
        </ul>
      </div>

      <blockquote>
        La primera compra es la más difícil. Después se vuelve hábito. Arrancá con poco, aprendé, y scale.
      </blockquote>
    `
  },
  'riesgo-cambiario-vs-mercado': {
    intro: `
      <p>Todo inversor en Argentina enfrenta dos grandes tipos de riesgo: el <strong>cambiario</strong> (lo que pasa con el dólar) y el <strong>de mercado</strong> (lo que pasa con el activo). Entender la diferencia es clave para tomar decisiones informadas.</p>

      <h2><i data-lucide="dollar-sign" class="w-5 h-5 text-amber-400"></i> Riesgo Cambiario</h2>
      <p>Es el riesgo de que el tipo de cambio se mueva en contra tuya. En Argentina, donde el dólar tiende a subir, esto juega a favor de los CEDEARs (que están atados al dólar). Pero si el dólar se estabiliza o baja, el precio en pesos del CEDEAR puede caer aunque la acción en USD no se haya movido.</p>
      <p><strong>Ejemplo:</strong> Comprás un CEDEAR a \$10.000 cuando el CCL está a \$1.000. Si el CCL baja a \$900 pero la acción no se mueve, tu CEDEAR vale \$9.000.</p>

      <h2><i data-lucide="bar-chart" class="w-5 h-5 text-indigo-400"></i> Riesgo de Mercado</h2>
      <p>Es el riesgo propio del activo. La acción de Apple puede caer porque la empresa reportó resultados malos, porque el sector tech está en baja o porque hay una recesión global. Este riesgo existe <strong>en cualquier moneda</strong>.</p>
      <p><strong>Ejemplo:</strong> Comprás AAPL a u\$s 240 y baja a u\$s 180 por malos resultados. Tu CEDEAR pierde valor incluso si el dólar sube.</p>

      <h2><i data-lucide="shuffle" class="w-5 h-5 text-emerald-400"></i> ¿Cómo se combinan?</h2>
      <p>En un CEDEAR, los dos riesgos se mezclan:</p>
      <ul>
        <li>Si la acción sube y el dólar sube → ganancia doble.</li>
        <li>Si la acción sube y el dólar baja → pueden compensarse.</li>
        <li>Si la acción baja y el dólar sube → pueden compensarse parcialmente.</li>
        <li>Si la acción baja y el dólar baja → pérdida doble.</li>
      </ul>

      <h2><i data-lucide="shield" class="w-5 h-5 text-amber-400"></i> Cobertura natural</h2>
      <p>Los CEDEARs tienen una "cobertura cambiaria natural": si el dólar sube, el CEDEAR sube. Por eso son tan populares en Argentina. Las ONs en dólares también ofrecen protección cambiaria, pero su precio depende más de la salud crediticia del emisor.</p>

      <blockquote>
        El riesgo cambiario te puede jugar a favor o en contra. El de mercado, siempre existe. La clave es entender cuál estás tomando en cada decisión.
      </blockquote>

      <div class="callout" style="border-left-color:#10b981;background:rgba(16,185,129,0.08);">
        <div class="callout-title" style="color:#10b981;"><i data-lucide="check-circle" class="w-4 h-4"></i> En una frase</div>
        <p class="mb-0">El riesgo cambiario es externo (país), el riesgo de mercado es interno (activo). En los CEDEARs vivís con ambos. En las ONs predomina el riesgo crediticio.</p>
      </div>
    `
  },
  'inflacion-pesos': {
    intro: `
      <p>En Argentina, la <strong>inflación</strong> es un tema cotidiano. Pero para quien empieza a invertir, entenderla es urgente: es el principal enemigo del que ahorra en pesos bajo el colchón.</p>

      <div class="callout">
        <div class="callout-title"><i data-lucide="trending-up" class="w-4 h-4"></i> En una frase</div>
        <p class="mb-0">La inflación es el aumento generalizado de precios. Si tus pesos no crecen al mismo ritmo, perdés poder adquisitivo sin darte cuenta.</p>
      </div>

      <h2><i data-lucide="dollar-sign" class="w-5 h-5 text-amber-400"></i> ¿Por qué tener todo en pesos es riesgoso?</h2>
      <p>Supongamos que tenés \$10.000 bajo el colchón durante un año con 40% de inflación:</p>
      <ul>
        <li><strong>Todavía tenés</strong> \$10.000 nominales.</li>
        <li><strong>Pero compran</strong> lo mismo que \$6.000 compraban el año anterior.</li>
        <li><strong>Perdiste</strong> \$4.000 de poder de compra sin que nadie te los haya robado.</li>
      </ul>

      <h2><i data-lucide="shield" class="w-5 h-5 text-emerald-400"></i> Cómo protege la inversión</h2>
      <p>Los instrumentos financieros están diseñados para <strong>superar a la inflación</strong>:</p>
      <ul>
        <li><strong>CEDEARs:</strong> atados al dólar CCL + valor de la acción. Históricamente le ganan a la inflación.</li>
        <li><strong>ONs:</strong> pagan intereses en dólares o ajustados por CER.</li>
        <li><strong>FCI ajustables:</strong> hay fondos que siguen la inflación (CER).</li>
      </ul>
      <p>Ninguno es perfecto, pero todos le ganan a tener los pesos quietos.</p>

      <h2><i data-lucide="calculator" class="w-5 h-5 text-indigo-400"></i> La regla del 72</h2>
      <p>Dividí 72 por la tasa de inflación anual y obtenés en cuántos años se licúa tu dinero. Ejemplo: 72 / 40% = 1,8 años. En menos de 2 años, tu poder de compra se reduce a la mitad.</p>

      <blockquote>
        La inflación no perdona al que espera. Invertir no es solo para ganar más: es para no perder el valor de lo que ya tenés.
      </blockquote>

      <div class="callout" style="border-left-color:#10b981;background:rgba(16,185,129,0.08);">
        <div class="callout-title" style="color:#10b981;"><i data-lucide="check-circle" class="w-4 h-4"></i> Resumen</div>
        <p class="mb-0">No importa si arrancás con poco: tener los pesos parados es la decisión más riesgosa de todas porque la inflación te los licúa.</p>
      </div>
    `
  },
  'plazo-fijo-vs-invertir': {
    intro: `
      <p>El <strong>plazo fijo</strong> es el producto financiero más conocido de Argentina. Pero no siempre es la mejor opción. Esta guía compara punto por punto.</p>

      <h2><i data-lucide="building" class="w-5 h-5 text-indigo-400"></i> Plazo fijo tradicional</h2>
      <ul>
        <li><strong>Rendimiento:</strong> tasa fija nominal anual (hoy ~30-40%).</li>
        <li><strong>Plazo:</strong> mínimo 30 días.</li>
        <li><strong>Riesgo:</strong> muy bajo (está garantizado por el banco central hasta cierto monto).</li>
        <li><strong>Gana a la inflación?</strong> Casi nunca. La tasa suele estar por debajo de la inflación real.</li>
      </ul>

      <h2><i data-lucide="trending-up" class="w-5 h-5 text-amber-400"></i> CEDEARs</h2>
      <ul>
        <li><strong>Rendimiento:</strong> variable, históricamente le gana al plazo fijo en períodos de 12+ meses.</li>
        <li><strong>Plazo:</strong> sin mínimo. Comprás hoy, vendés cuando quieras.</li>
        <li><strong>Riesgo:</strong> moderado a alto (depende del activo).</li>
        <li><strong>Gana a la inflación?</strong> Sí, en la mayoría de los períodos desde 2020.</li>
      </ul>

      <h2><i data-lucide="landmark" class="w-5 h-5 text-emerald-400"></i> ONs (Obligaciones Negociables)</h2>
      <ul>
        <li><strong>Rendimiento:</strong> cupones en dólares. Tasa fija conocida desde el inicio.</li>
        <li><strong>Plazo:</strong> mediano-largo (1 a 5 años típicamente).</li>
        <li><strong>Riesgo:</strong> bajo a moderado (depende del emisor).</li>
        <li><strong>Gana a la inflación?</strong> Si el cupón en dólares supera la devaluación, sí.</li>
      </ul>

      <h2><i data-lucide="scale" class="w-5 h-5 text-indigo-400"></i> Tabla comparativa</h2>
      <p>En un escenario de inflación alta (40-50% anual):</p>
      <ul>
        <li><strong>Plazo fijo:</strong> rinde 30-40% → <strong>pierde</strong> contra inflación.</li>
        <li><strong>CEDEAR (AAPL):</strong> rindió ~60% en 2023 → <strong>gana</strong>.</li>
        <li><strong>ON dólar:</strong> cupón 6-8% USD + devaluación ~30% → ganancia total ~50% → <strong>gana</strong>.</li>
      </ul>

      <blockquote>
        El plazo fijo sirve para estacionar plata por días o semanas. Para objetivos de mediano/largo plazo, CEDEARs y ONs suelen ser mejores.
      </blockquote>

      <div class="callout" style="border-left-color:#10b981;background:rgba(16,185,129,0.08);">
        <div class="callout-title" style="color:#10b981;"><i data-lucide="check-circle" class="w-4 h-4"></i> Resumen</div>
        <p class="mb-0">El plazo fijo es seguro pero no te hace ganarle a la inflación. Si querés que tu dinero crezca de verdad, necesitás instrumentos como CEDEARs u ONs.</p>
      </div>
    `
  },
  'cuanto-dinero-necesito': {
    intro: `
      <p>Una de las excusas más comunes para no empezar es "no tengo suficiente plata". La realidad es que <strong>podés arrancar con muy poco</strong>.</p>

      <div class="callout">
        <div class="callout-title"><i data-lucide="wallet" class="w-4 h-4"></i> Buenas noticias</div>
        <p class="mb-0">No necesitás millones. Con montos accesibles podés comprar CEDEARs, ONs o FCI desde el primer día.</p>
      </div>

      <h2><i data-lucide="shopping-cart" class="w-5 h-5 text-emerald-400"></i> Mínimos por instrumento</h2>
      <ul>
        <li><strong>CEDEARs:</strong> algunos como KO (Coca-Cola) pueden comprarse por \$2.000-\$5.000. AAPL está alrededor de \$8.000-\$15.000.</li>
        <li><strong>ONs:</strong> el mínimo suele ser 1 ON (entre \$10.000 y \$50.000 dependiendo del emisor).</li>
        <li><strong>FCI:</strong> muchos aceptan desde \$500 o \$1.000. Es la puerta de entrada más baja.</li>
        <li><strong>Bonos argentinos:</strong> como AL30 o GD30, se compran desde \$5.000-\$10.000.</li>
      </ul>

      <h2><i data-lucide="target" class="w-5 h-5 text-indigo-400"></i> Estrategias para arrancar con poco</h2>
      <ul>
        <li><strong>Empezá con un FCI de renta fija:</strong> con \$1.000 ya estás diversificado.</li>
        <li><strong>Comprá 1 CEDEAR por mes:</strong> construís posición de a poco.</li>
        <li><strong>Usá la compra fraccionada:</strong> algunos brokers permiten comprar fracciones de CEDEAR.</li>
      </ul>

      <h2><i data-lucide="alert-triangle" class="w-5 h-5 text-amber-400"></i> Cuidado con las comisiones</h2>
      <p>Si operás montos muy chicos, las comisiones del broker pueden comerte una parte importante de la ganancia. Buscá brokers con comisiones fijas bajas o gratis para montos chicos.</p>

      <blockquote>
        "Arrancá con lo que tengas. \$2.000 invertidos rinden más que \$2.000 quietos, y el hábito vale mucho más que el monto inicial."
      </blockquote>

      <div class="callout" style="border-left-color:#10b981;background:rgba(16,185,129,0.08);">
        <div class="callout-title" style="color:#10b981;"><i data-lucide="check-circle" class="w-4 h-4"></i> Resumen</div>
        <p class="mb-0">Con \$1.000-\$5.000 ya podés empezar. Lo importante no es el monto, sino adquirir el hábito de invertir periódicamente.</p>
      </div>
    `
  },
  'que-es-byma': {
    intro: `
      <p>Cuando operás en la bolsa argentina, el nombre que más escuchás es <strong>BYMA</strong> (Bolsas y Mercados Argentinos). Es el lugar donde se ejecutan todas las órdenes de compra y venta.</p>

      <div class="callout">
        <div class="callout-title"><i data-lucide="building" class="w-4 h-4"></i> Idea clave</div>
        <p class="mb-0">BYMA es el "mercado" donde se encuentran compradores y vendedores. Tu broker envía tu orden a BYMA y allí se ejecuta.</p>
      </div>

      <h2><i data-lucide="workflow" class="w-5 h-5 text-indigo-400"></i> ¿Cómo se compone el mercado argentino?</h2>
      <ul>
        <li><strong>BYMA:</strong> mercado de acciones, CEDEARs, bonos, ONs. Es el principal.</li>
        <li><strong>MAE:</strong> Mercado Abierto Electrónico. Para operaciones mayoristas de bonos y ONs.</li>
        <li><strong>Caja de Valores:</strong> el depósito central. Guarda tus activos digitalmente. Cuando comprás, la tenencia queda registrada ahí.</li>
        <li><strong>CNV:</strong> Comisión Nacional de Valores. Es el ente regulador que controla a brokers y mercados.</li>
      </ul>

      <h2><i data-lucide="clock" class="w-5 h-5 text-amber-400"></i> Horarios de operación</h2>
      <ul>
        <li><strong>Apertura:</strong> 11:00 AM (pre-market desde 10:30 para algunos activos).</li>
        <li><strong>Cierre:</strong> 17:00 HS.</li>
        <li><strong>Subasta de cierre:</strong> 16:55 a 17:00.</li>
      </ul>

      <h2><i data-lucide="lock" class="w-5 h-5 text-emerald-400"></i> ¿Por qué es seguro?</h2>
      <p>Porque BYMA es una sociedad autorizada y controlada por la CNV. Cada operación se registra, liquida y custodia. Vos no le "prestás" los activos a nadie: quedan en la Caja de Valores a tu nombre.</p>

      <blockquote>
        Cuando comprás un CEDEAR, no le comprás a tu broker. Le comprás a otro inversor a través de BYMA. El broker es solo el intermediario.
      </blockquote>

      <div class="callout" style="border-left-color:#10b981;background:rgba(16,185,129,0.08);">
        <div class="callout-title" style="color:#10b981;"><i data-lucide="check-circle" class="w-4 h-4"></i> Resumen</div>
        <p class="mb-0">BYMA es el corazón del mercado argentino. Vos operás a través de un broker, pero la ejecución y custodia están respaldadas por toda una infraestructura regulada.</p>
      </div>
    `
  },
  'guia-tipos-de-cambio': {
    intro: `
      <p>En Argentina conviven múltiples tipos de cambio. Entender cada uno es clave para saber cuánto vale realmente lo que comprás y vendés.</p>

      <h2><i data-lucide="banknote" class="w-5 h-5 text-amber-400"></i> Dólar Blue</h2>
      <p>Se compra y vende en el mercado informal ("cuevas"). No está regulado. Sirve como referencia, pero no se puede usar para operar en el mercado financiero.</p>

      <h2><i data-lucide="landmark" class="w-5 h-5 text-indigo-400"></i> Dólar MEP (Bolsa)</h2>
      <p>Se obtiene comprando un bono en pesos y vendiéndolo en dólares <strong>en el mismo día</strong>. Es el más usado para dolarizarse desde una cuenta de broker sin límite mensual.</p>

      <h2><i data-lucide="globe" class="w-5 h-5 text-emerald-400"></i> Dólar CCL (Contado con Liquidación)</h2>
      <p>Es similar al MEP pero tarda <strong>2 días hábiles</strong> en liquidarse. Se usa cuando querés enviar dólares a una cuenta en el exterior. Es el que importa para los CEDEARs.</p>

      <h2><i data-lucide="credit-card" class="w-5 h-5 text-blue-400"></i> Dólar Tarjeta</h2>
      <p>Se aplica a consumos en dólares con tarjeta de crédito. Es el CCL oficial más impuestos (30% + 35% aprox.). Es el más caro de todos.</p>

      <h2><i data-lucide="piggy-bank" class="w-5 h-5 text-amber-400"></i> Dólar Ahorro</h2>
      <p>Se puede comprar hasta u$s 200 por mes si no recibiste subsidios o ayuda del Estado. Tiene impuestos (alrededor del 60% sobre el valor oficial).</p>

      <blockquote>
        Para el inversor de CEDEARs, el dólar que importa es el CCL. El resto son útiles para otros objetivos (ahorro, viajes, consumos).
      </blockquote>

      <div class="callout" style="border-left-color:#10b981;background:rgba(16,185,129,0.08);">
        <div class="callout-title" style="color:#10b981;"><i data-lucide="check-circle" class="w-4 h-4"></i> Resumen</div>
        <p class="mb-0">Cada tipo de cambio tiene un uso distinto. Para invertir, seguí el CCL. Para ahorrar sin riesgo, el MEP es más simple y barato de impuestos.</p>
      </div>
    `
  },
  'perfil-inversor': {
    intro: `
      <p>Antes de comprar tu primer activo, conviene saber <strong>qué tipo de inversor sos</strong>. No es lo mismo invertir para within 3 meses que para 10 años, ni tener aversión al riesgo que animarse a la volatilidad.</p>

      <h2><i data-lucide="umbrella" class="w-5 h-5 text-emerald-400"></i> Perfil Conservador</h2>
      <ul>
        <li><strong>Objetivo:</strong> preservar el capital, ganarle a la inflación.</li>
        <li><strong>Horizonte:</strong> corto a mediano plazo (6 meses - 2 años).</li>
        <li><strong>Reacción a pérdidas:</strong> no tolera perder plata ni temporalmente.</li>
        <li><strong>Instrumentos:</strong> ONs grado inversión, FCI renta fija, bonos cortos.</li>
      </ul>

      <h2><i data-lucide="balance-scale" class="w-5 h-5 text-indigo-400"></i> Perfil Moderado</h2>
      <ul>
        <li><strong>Objetivo:</strong> crecer con control.</li>
        <li><strong>Horizonte:</strong> mediano plazo (2 - 5 años).</li>
        <li><strong>Reacción a pérdidas:</strong> acepta bajas temporales de hasta 10-15%.</li>
        <li><strong>Instrumentos:</strong> mix de CEDEARs defensivos + ONs + FCI mixto.</li>
      </ul>

      <h2><i data-lucide="rocket" class="w-5 h-5 text-amber-400"></i> Perfil Agresivo</h2>
      <ul>
        <li><strong>Objetivo:</strong> máxima rentabilidad posible.</li>
        <li><strong>Horizonte:</strong> largo plazo (5+ años).</li>
        <li><strong>Reacción a pérdidas:</strong> acepta caídas de 30-40% sin vender.</li>
        <li><strong>Instrumentos:</strong> CEDEARs tecnológicos, acciones argentinas, ETFs apalancados.</li>
      </ul>

      <h2><i data-lucide="check-circle" class="w-5 h-5 text-emerald-400"></i> Autoevaluación rápida</h2>
      <p>Respondé estas preguntas para orientarte:</p>
      <ul>
        <li>Si tu cartera cae 20% en un mes, ¿vendés todo? → <strong>Conservador</strong></li>
        <li>¿Esperás unos meses a que se recupere? → <strong>Moderado</strong></li>
        <li>¿Aprovechás para comprar más barato? → <strong>Agresivo</strong></li>
      </ul>

      <blockquote>
        No hay perfil correcto o incorrecto. Hay un perfil que se adapta a tu situación actual. Y puede cambiar con el tiempo.
      </blockquote>

      <div class="callout" style="border-left-color:#10b981;background:rgba(16,185,129,0.08);">
        <div class="callout-title" style="color:#10b981;"><i data-lucide="check-circle" class="w-4 h-4"></i> Resumen</div>
        <p class="mb-0">Conocé tu perfil antes de invertir. Elegir instrumentos que no matchean con tu tolerancia al riesgo es la receta para vender en el peor momento.</p>
      </div>
    `
  },
  'cuando-el-mercado-se-desploma': {
    intro: `
      <p>Tarde o temprano, el mercado tiene un mal día (o un mal mes). En Argentina pasa seguido. Saber cómo reaccionar es lo que separa al inversor experimentado del que pierde plata por pánico.</p>

      <div class="callout">
        <div class="callout-title"><i data-lucide="heart-pulse" class="w-4 h-4"></i> Primera regla</div>
        <p class="mb-0">No tomes decisiones bajo pánico. Las caídas bruscas suelen ser temporales. Vender en el peor momento es el error más caro.</p>
      </div>

      <h2><i data-lucide="history" class="w-5 h-5 text-indigo-400"></i> Ejemplos de caídas históricas</h2>
      <ul>
        <li><strong>2020 (Covid):</strong> el S&P500 cayó ~34% en 1 mes. Un año después estaba en máximos históricos.</li>
        <li><strong>2022 (Argentina):</strong> los CEDEARs cayeron ~25% por suba de tasas en EE.UU. En 2023 se recuperaron con fuerza.</li>
        <li><strong>2024:</strong> volatilidad por ruido político local. Los que mantuvieron posición recuperaron en meses.</li>
      </ul>

      <h2><i data-lucide="brain" class="w-5 h-5 text-amber-400"></i> ¿Qué hacer durante una caída?</h2>
      <ul>
        <li><strong>No entres en pánico:</strong> revisá por qué caés. Si es el mercado en general, no es culpa de tu activo.</li>
        <li><strong>No mires la cotización 20 veces por día:</strong> solo genera ansiedad.</li>
        <li><strong>Si tenés efectivo, aprovechá:</strong> comprar en baja se llama "promediar" y es una estrategia de largo plazo.</li>
        <li><strong>Revisá tu tesis inicial:</strong> si la razón por la que compraste el activo sigue vigente, mantené.</li>
      </ul>

      <h2><i data-lucide="alert-triangle" class="w-5 h-5 text-red-400"></i> Cuándo SÍ vender</h2>
      <ul>
        <li><strong>Cambiaron los fundamentos:</strong> la empresa quebró, el emisor de la ON no paga.</li>
        <li><strong>Necesitás la plata:</strong> porque perdiste el trabajo o tenés una urgencia real.</li>
        <li><strong>Encontraste una inversión mucho mejor:</strong> pero después de analizar con calma.</li>
      </ul>

      <blockquote>
        "El mercado es un mecanismo que transfiere dinero del impaciente al paciente." — Warren Buffett
      </blockquote>

      <div class="callout" style="border-left-color:#10b981;background:rgba(16,185,129,0.08);">
        <div class="callout-title" style="color:#10b981;"><i data-lucide="check-circle" class="w-4 h-4"></i> Resumen</div>
        <p class="mb-0">Las caídas son normales. El que vende en pánico pierde; el que espera o compra más barato, gana a largo plazo.</p>
      </div>
    `
  },
  'leer-cotizacion-bid-ask': {
    intro: `
      <p>Cuando abrís la pantalla de tu broker o de AR-CEDEAR Terminal, ves números que pueden confundir al principio. Dos de los más importantes son el <strong>bid</strong> y el <strong>ask</strong>.</p>

      <h2><i data-lucide="arrow-down" class="w-5 h-5 text-red-400"></i> Bid: precio de compra</h2>
      <p>Es el precio <strong>más alto</strong> que alguien está dispuesto a pagar por el activo en este momento. Si querés <strong>vender</strong> ya, vas a recibir aproximadamente el bid.</p>

      <h2><i data-lucide="arrow-up" class="w-5 h-5 text-green-400"></i> Ask: precio de venta</h2>
      <p>Es el precio <strong>más bajo</strong> al que alguien está dispuesto a vender. Si querés <strong>comprar</strong> ya, vas a pagar aproximadamente el ask.</p>

      <h2><i data-lucide="move-horizontal" class="w-5 h-5 text-amber-400"></i> Spread: la diferencia</h2>
      <p>La diferencia entre bid y ask se llama <strong>spread</strong>. En activos líquidos (como AAPL o KO), el spread es chico (0.1-0.5%). En activos poco operados, puede ser grande (2-5%).</p>
      <p><strong>Ejemplo:</strong> Si AAPL tiene bid \$9.800 y ask \$9.850, el spread es \$50 (0.5%). Comprás a \$9.850 y si vendés inmediato recibís \$9.800 — perdés el spread. Por eso conviene mantener las posiciones.</p>

      <h2><i data-lucide="bar-chart-3" class="w-5 h-5 text-indigo-400"></i> Volumen</h2>
      <p>Es la cantidad de activos que se operaron en el día. Más volumen = más liquidez = spreads más chicos. Si ves un activo con volumen muy bajo, cuidado al entrar y salir.</p>

      <h2><i data-lucide="eye" class="w-5 h-5 text-emerald-400"></i> Precio de cierre</h2>
      <p>Es el precio al que se opera el activo en la subasta de cierre de BYMA (17:00 HS). Muchos lo usan como referencia del día, pero no refleja lo que vas a pagar mañana.</p>

      <blockquote>
        "No te guíes por el precio de cierre solo. Mirá el bid/ask actual para saber cuánto vale realmente lo que querés comprar o vender ahora."
      </blockquote>

      <div class="callout" style="border-left-color:#10b981;background:rgba(16,185,129,0.08);">
        <div class="callout-title" style="color:#10b981;"><i data-lucide="check-circle" class="w-4 h-4"></i> Resumen</div>
        <p class="mb-0">Bid = compran, Ask = venden, Spread = diferencia. Para activos con spread grande, usá órdenes límite en vez de comprar a mercado.</p>
      </div>
    `
  },
  'costo-de-no-invertir': {
    intro: `
      <p>A veces el mayor riesgo no es perder plata invirtiendo, sino <strong>no invertir nada</strong>. Este artículo muestra con números lo que cuesta dejar los pesos quietos.</p>

      <div class="callout" style="border-left-color:#f59e0b;background:rgba(245,158,11,0.08);">
        <div class="callout-title" style="color:#f59e0b;"><i data-lucide="alert-triangle" class="w-4 h-4"></i> Dato clave</div>
        <p class="mb-0">Con inflación del 40% anual, \$100.000 pierden \$40.000 de poder de compra en 12 meses sin moverlos.</p>
      </div>

      <h2><i data-lucide="table" class="w-5 h-5 text-indigo-400"></i> Simulación: \$10.000 en 5 años</h2>
      <p>Supongamos que hoy tenés \$10.000 y no los tocás. Con inflación anual promedio del 40%, en 5 años:</p>
      <ul>
        <li><strong>Año 1:</strong> valen \$7.140 en poder de compra real.</li>
        <li><strong>Año 2:</strong> valen \$5.100.</li>
        <li><strong>Año 3:</strong> valen \$3.640.</li>
        <li><strong>Año 4:</strong> valen \$2.600.</li>
        <li><strong>Año 5:</strong> valen <strong>\$1.860</strong>.</li>
      </ul>
      <p>Perdiste más del 80% de tu poder de compra sin darte cuenta.</p>

      <h2><i data-lucide="trending-up" class="w-5 h-5 text-emerald-400"></i> La alternativa</h2>
      <p>Si esos mismos \$10.000 los invertías en un CEDEAR de Apple (que rindió en promedio ~35% en USD + devaluación del peso), podrías haber multiplicado tu capital en lugar de perderlo.</p>

      <h2><i data-lucide="clock" class="w-5 h-5 text-amber-400"></i> El costo de esperar</h2>
      <p>Cada mes que pasás sin invertir, la inflación te come un pedazo. No hace falta "timear" el mercado perfecto. Lo que importa es <strong>el tiempo en el mercado</strong>, no tratar de adivinar el momento exacto.</p>

      <blockquote>
        "El mejor día para empezar a invertir fue ayer. El segundo mejor es hoy. Cada día que pasa sin invertir, la inflación gana."
      </blockquote>

      <div class="callout" style="border-left-color:#10b981;background:rgba(16,185,129,0.08);">
        <div class="callout-title" style="color:#10b981;"><i data-lucide="check-circle" class="w-4 h-4"></i> Resumen</div>
        <p class="mb-0">El verdadero riesgo no es invertir y perder. Es no invertir y perder <strong>seguro</strong> por inflación.</p>
      </div>
    `
  },
  'glosario-financiero': {
    intro: `
      <p>Una guía rápida de los términos más usados en el mercado argentino. Volvé a esta página cada vez que encuentres una palabra que no entiendas.</p>

      <h2><i data-lucide="book" class="w-5 h-5 text-indigo-400"></i> A - C</h2>
      <ul>
        <li><strong>Acción:</strong> parte del capital de una empresa. Si tenés una acción, sos dueño de una fracción de esa compañía.</li>
        <li><strong>Amortización:</strong> devolución del capital prestado (en una ON o bono), puede ser al vencimiento o en cuotas.</li>
        <li><strong>Ask:</strong> precio al que alguien ofrece vender un activo.</li>
        <li><strong>Bid:</strong> precio al que alguien ofrece comprar un activo.</li>
        <li><strong>Bono:</strong> deuda emitida por un gobierno o empresa. Similar a una ON pero generalmente soberano.</li>
        <li><strong>BYMA:</strong> Bolsas y Mercados Argentinos. El mercado donde se opera.</li>
        <li><strong>Caja de Valores:</strong> depositaria central de activos financieros en Argentina.</li>
        <li><strong>CCL (Contado con Liquidación):</strong> tipo de cambio usado para comprar dólares y enviarlos al exterior.</li>
        <li><strong>CEDEAR:</strong> Certificado de Depósito Argentino. Representa una acción extranjera operando en el mercado local.</li>
        <li><strong>CNV:</strong> Comisión Nacional de Valores. Regula el mercado de capitales argentino.</li>
        <li><strong>Cupón:</strong> pago de interés periódico de un bono u ON.</li>
      </ul>

      <h2><i data-lucide="book" class="w-5 h-5 text-emerald-400"></i> D - L</h2>
      <ul>
        <li><strong>Dividendo:</strong> parte de la ganancia de una empresa que se reparte entre sus accionistas.</li>
        <li><strong>Diversificación:</strong> estrategia de distribuir la inversión entre varios activos para reducir riesgo.</li>
        <li><strong>FCI (Fondo Común de Inversión):</strong> vehículo que junta dinero de muchos inversores para armar una cartera.</li>
        <li><strong>Inflación:</strong> aumento generalizado de precios. Reduce el poder de compra de la moneda.</li>
        <li><strong>Interés compuesto:</strong> ganar intereses sobre intereses ya generados. Es el motor del crecimiento a largo plazo.</li>
        <li><strong>Liquidez:</strong> facilidad para comprar o vender un activo sin afectar su precio.</li>
      </ul>

      <h2><i data-lucide="book" class="w-5 h-5 text-amber-400"></i> M - Z</h2>
      <ul>
        <li><strong>MEP:</strong> dólar Bolsa. Se obtiene comprando y vendiendo bonos en pesos/dólares.</li>
        <li><strong>ON (Obligación Negociable):</strong> deuda de una empresa privada. Pagan intereses periódicos.</li>
        <li><strong>Perfil del inversor:</strong> clasificación según tolerancia al riesgo (conservador, moderado, agresivo).</li>
        <li><strong>Ratio de conversión:</strong> cuántos CEDEARs equivalen a una acción real en el exterior.</li>
        <li><strong>Renta fija:</strong> instrumentos que pagan un interés conocido (bonos, ONs, plazos fijos).</li>
        <li><strong>Renta variable:</strong> instrumentos cuyo rendimiento no está garantizado (acciones, CEDEARs).</li>
        <li><strong>Spread:</strong> diferencia entre el precio de compra (bid) y venta (ask).</li>
        <li><strong>Ticker:</strong> código de identificación de un activo (ej: AAPL para Apple, KO para Coca-Cola).</li>
        <li><strong>Volatilidad:</strong> magnitud de las variaciones de precio. Alta volatilidad = más riesgo y potencial de ganancia.</li>
      </ul>

      <blockquote>
        "Conocer los términos es el primer paso para sentirte seguro en el mundo de las inversiones."
      </blockquote>
    `
  },
  'principales-brokers-argentina': {
    intro: `
      <p>Elegir <strong>dónde operar</strong> es una de las primeras decisiones que tenés que tomar. En Argentina hay varios brokers regulados. Acá te contamos los principales para que compares.</p>

      <div class="callout">
        <div class="callout-title"><i data-lucide="shield-check" class="w-4 h-4"></i> Todos están regulados por CNV</div>
        <p class="mb-0">Los brokers de esta lista están registrados en la Comisión Nacional de Valores. Tus activos están en la Caja de Valores a tu nombre, separados del patrimonio del broker.</p>
      </div>

      <h2><i data-lucide="building-2" class="w-5 h-5 text-indigo-400"></i> Invertir Online (IOL)</h2>
      <p><strong>IOL</strong> es uno de los brokers más elegidos por su equilibrio entre costo y facilidad de uso.</p>
      <ul>
        <li><strong>Comisiones:</strong> bajas, con promociones frecuentes para operar gratis los primeros meses.</li>
        <li><strong>Plataforma:</strong> web y app intuitivas. Ideal para principiantes.</li>
        <li><strong>Variedad:</strong> acciones, CEDEARs, ONs, bonos, FCI, futuros, opciones.</li>
        <li><strong>Atención:</strong> soporte por chat, mail y teléfono.</li>
        <li><strong>Ideal para:</strong> quien arranca y quiere una plataforma simple + comisiones razonables.</li>
      </ul>

      <h2><i data-lucide="building-2" class="w-5 h-5 text-emerald-400"></i> Inviu</h2>
      <p><strong>Inviu</strong> se destaca por ser 100% digital y tener un enfoque moderno.</p>
      <ul>
        <li><strong>Comisiones:</strong> cero comisiones para compras de CEDEARs desde \$0 (con límites). Muy atractivo para montos chicos.</li>
        <li><strong>Plataforma:</strong> app-first, diseñada para el celular. Experiencia tipo "fintech".</li>
        <li><strong>Variedad:</strong> CEDEARs, ONs, bonos, FCI.</li>
        <li><strong>Diferenciador:</strong> se integra con Cuenta DNI (Banco Provincia) y tiene plazos fijos.</li>
        <li><strong>Ideal para:</strong> quien opera desde el celular y busca cero comisiones.</li>
      </ul>

      <h2><i data-lucide="building-2" class="w-5 h-5 text-amber-400"></i> Balanz</h2>
      <p><strong>Balanz</strong> es conocido por su calidad de research y análisis de mercado.</p>
      <ul>
        <li><strong>Comisiones:</strong> medias-altas, pero incluyen acceso a informes y recomendaciones de expertos.</li>
        <li><strong>Plataforma:</strong> web robusta + app. Herramientas de análisis avanzadas.</li>
        <li><strong>Variedad:</strong> CEDEARs, ONs, bonos, FCI, futuros, opciones, ETFs.</li>
        <li><strong>Diferenciador:</strong> equipo de Research y asesores dedicados para perfiles +高端.</li>
        <li><strong>Ideal para:</strong> inversores que valoran el análisis profesional y están dispuestos a pagar por él.</li>
      </ul>

      <h2><i data-lucide="building-2" class="w-5 h-5 text-blue-400"></i> PPI (Personal Portfolio Investments)</h2>
      <p><strong>PPI</strong> es uno de los brokers con más trayectoria y variedad de productos.</p>
      <ul>
        <li><strong>Comisiones:</strong> competitivas. Tienen planes con costo fijo mensual para operadores frecuentes.</li>
        <li><strong>Plataforma:</strong> web profesional (PPI Desktop) + app. Gráficos y herramientas avanzadas.</li>
        <li><strong>Variedad:</strong> CEDEARs, ONs, bonos, FCI, futuros, opciones, cauciones, fideicomisos.</li>
        <li><strong>Diferenciador:</strong> plataforma muy completa para quien quiere hacer análisis técnico y fundamental.</li>
        <li><strong>Ideal para:</strong> inversores de nivel intermedio/avanzado que quieren herramientas profesionales.</li>
      </ul>

      <h2><i data-lucide="table" class="w-5 h-5 text-indigo-400"></i> Comparativa rápida</h2>
      <ul>
        <li><strong>Más barato para empezar:</strong> Inviu (sin comisiones en CEDEARs).</li>
        <li><strong>Mejor relación costo-calidad:</strong> IOL.</li>
        <li><strong>Mejor research:</strong> Balanz.</li>
        <li><strong>Más completo:</strong> PPI.</li>
      </ul>

      <blockquote>
        No hay un broker "mejor" para todos. El mejor es el que se adapta a tus necesidades, montos y estilo de inversión.
      </blockquote>

      <div class="callout" style="border-left-color:#10b981;background:rgba(16,185,129,0.08);">
        <div class="callout-title" style="color:#10b981;"><i data-lucide="check-circle" class="w-4 h-4"></i> Recomendación</div>
        <p class="mb-0">Si estás empezando: IOL o Inviu por su simplicidad y costos bajos. Si ya tenés experiencia: PPI o Balanz por sus herramientas y research.</p>
      </div>
    `
  }
};
