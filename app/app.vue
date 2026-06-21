<template>
  <div class="page">
    <header class="nav">
      <div class="nav-inner">
        <div class="brand">
          <span class="brand-dot" />
          <span class="brand-name">Grivox</span>
        </div>
        <nav class="nav-links">
          <a href="#features">Características</a>
          <a href="#security">Seguridad</a>
          <a href="#compare">Comparativa</a>
          <a href="#how">Cómo funciona</a>
          <a href="#feedback">Feedback</a>
        </nav>
        <a class="nav-cta" href="https://admin.grivox.io/register">Crear cuenta gratis</a>
      </div>
    </header>

    <section class="hero">
      <div class="hero-inner">
        <span class="badge">100% gratis, sin tarjeta de crédito</span>
        <h1>Documenta tu trabajo y compártelo con tus clientes sin complicaciones</h1>
        <p class="hero-sub">
          Grivox es la plataforma para crear documentación técnica organizada por workspaces
          y entregarla a tus clientes mediante un link protegido con contraseña —
          sin que ellos necesiten crear una cuenta.
        </p>
        <div class="hero-actions">
          <a class="btn-primary" href="https://admin.grivox.io/register">Crear cuenta gratis</a>
          <a class="btn-secondary" href="#how">Ver cómo funciona</a>
        </div>
      </div>
      <div class="hero-card">
        <img src="/editor-preview.png" alt="Editor de documentación de Grivox" />
      </div>
    </section>

    <section class="logos">
      <p>Pensado para freelancers, agencias y equipos que entregan documentación técnica a clientes</p>
    </section>

    <section id="features" class="features">
      <div class="section-head">
        <span class="section-tag">Características</span>
        <h2>Todo lo que necesitas para documentar y entregar</h2>
      </div>
      <div class="features-grid">
        <div class="feature-card" v-for="f in features" :key="f.title">
          <div class="feature-icon" v-html="f.icon" />
          <h3>{{ f.title }}</h3>
          <p>{{ f.desc }}</p>
        </div>
      </div>
    </section>

    <section id="security" class="security">
      <div class="section-head">
        <span class="section-tag">Seguridad</span>
        <h2>Control de acceso en tres niveles</h2>
        <p class="section-sub">
          No todo el contenido de un workspace tiene el mismo nivel de sensibilidad.
          Grivox te deja proteger justo lo que necesitas, con un enfoque
          <strong>zero trust</strong>: la contraseña de una sección cifrada nunca se guarda en el
          servidor, así que ni el administrador del workspace puede ver ese contenido sin ella.
        </p>
      </div>
      <div class="security-grid">
        <div class="security-card">
          <span class="security-step">01</span>
          <h3>Entrega accesos con un link</h3>
          <p>Comparte un workspace completo con un link y una contraseña generada automáticamente. Así de fácil le entregas accesos a un cliente, sin que cree una cuenta.</p>
          <div class="mac-frame">
            <div class="mac-frame-bar"><span class="dot red" /><span class="dot yellow" /><span class="dot green" /></div>
            <img class="mac-frame-img" src="/security-share-access.png" alt="Modal de Grivox mostrando el link y la contraseña generados al compartir un workspace" />
          </div>
        </div>
        <div class="security-card">
          <span class="security-step">02</span>
          <h3>Bloquea un documento puntual</h3>
          <p>Dentro de un link ya desbloqueado, puedes pedir una contraseña adicional para un documento específico — para que no cualquiera con el link general acceda a ese módulo.</p>
          <div class="mac-frame">
            <div class="mac-frame-bar"><span class="dot red" /><span class="dot yellow" /><span class="dot green" /></div>
            <img class="mac-frame-img" src="/security-document-lock.png" alt="Panel de Grivox activando una contraseña adicional para un documento específico" />
          </div>
        </div>
        <div class="security-card">
          <span class="security-step">03</span>
          <h3>Cifra una sección, zero trust</h3>
          <p>Cifra un bloque de contenido con su propia contraseña, generada y verificada en el navegador. Esa contraseña no se guarda en ningún lado — ni Grivox ni tú, como administrador, pueden ver el contenido sin ella.</p>
          <div class="mac-frame">
            <div class="mac-frame-bar"><span class="dot red" /><span class="dot yellow" /><span class="dot green" /></div>
            <img class="mac-frame-img" src="/security-encrypted-section.png" alt="Bloque de contenido cifrado en Grivox pidiendo la contraseña del bloque para revelarlo" />
          </div>
        </div>
      </div>
    </section>

    <section id="compare" class="compare">
      <span class="compare-glow glow-1" />
      <span class="compare-glow glow-2" />
      <div class="section-head dark">
        <span class="section-tag light">Comparativa</span>
        <h2>¿Por qué no usar GitBook o Confluence?</h2>
        <p class="section-sub light">
          Son excelentes herramientas, pero no fueron diseñadas para entregar documentación
          a clientes externos de forma simple, rápida y protegida. Grivox sí.
        </p>
      </div>
      <div class="compare-table">
        <div class="compare-row compare-head">
          <span></span>
          <span class="col-grivox">Grivox</span>
          <span>GitBook</span>
          <span>Confluence</span>
        </div>
        <div class="compare-row" v-for="r in comparison" :key="r.label">
          <span class="row-label">{{ r.label }}</span>
          <span class="col-grivox">
            <span v-if="r.grivox === true" class="cell-icon yes" v-html="ICON_CHECK" />
            <span v-else-if="r.grivox === false" class="cell-icon no" v-html="ICON_CROSS" />
            <span v-else class="cell-text">{{ r.grivox }}</span>
          </span>
          <span>
            <span v-if="r.gitbook === true" class="cell-icon yes" v-html="ICON_CHECK" />
            <span v-else-if="r.gitbook === false" class="cell-icon no" v-html="ICON_CROSS" />
            <span v-else class="cell-text muted">{{ r.gitbook }}</span>
          </span>
          <span>
            <span v-if="r.confluence === true" class="cell-icon yes" v-html="ICON_CHECK" />
            <span v-else-if="r.confluence === false" class="cell-icon no" v-html="ICON_CROSS" />
            <span v-else class="cell-text muted">{{ r.confluence }}</span>
          </span>
        </div>
      </div>
      <div class="compare-cta">
        <a class="btn-primary large" href="https://admin.grivox.io/register">Probar Grivox gratis</a>
      </div>
    </section>

    <section id="how" class="how">
      <div class="section-head">
        <span class="section-tag">Cómo funciona</span>
        <h2>De cero a documentación entregada en minutos</h2>
      </div>
      <div class="how-grid">
        <div class="how-card" v-for="(s, i) in steps" :key="s.title">
          <span class="how-number">{{ i + 1 }}</span>
          <h3>{{ s.title }}</h3>
          <p>{{ s.desc }}</p>
        </div>
      </div>
    </section>

    <section id="feedback" class="feedback">
      <div class="section-head">
        <span class="section-tag">Feedback</span>
        <h2>¿Ya usas Grivox? Cuéntanos qué tal</h2>
        <p class="section-sub">
          Grivox está en construcción constante. Cuéntanos qué te gustó, qué te trabó o qué
          te gustaría ver — leemos cada mensaje.
        </p>
      </div>
      <form class="feedback-form" @submit.prevent="onSendFeedback">
        <div class="feedback-row">
          <input v-model="feedback.name" placeholder="Tu nombre" required />
          <input v-model="feedback.email" type="email" placeholder="Tu email" required />
        </div>
        <textarea v-model="feedback.message" rows="4" placeholder="Cuéntanos tu experiencia con Grivox..." required />
        <button type="submit" class="btn-primary">Enviar feedback</button>
        <p v-if="feedbackSent" class="feedback-sent">¡Gracias! Se abrió tu cliente de correo para enviarlo.</p>
      </form>
    </section>

    <section class="cta">
      <span class="compare-glow glow-1" />
      <span class="compare-glow glow-2" />
      <h2>Empieza a documentar hoy, gratis</h2>
      <p>Crea tu cuenta, arma tu primer workspace y comparte tu primer link en minutos.</p>
      <a class="btn-primary large" href="https://admin.grivox.io/register">Crear cuenta gratis</a>
    </section>

    <footer class="footer">
      <div class="brand">
        <span class="brand-dot" />
        <span class="brand-name">Grivox</span>
      </div>
      <p>Documentación clara para tu equipo, entregada con confianza a tus clientes.</p>
    </footer>
  </div>
</template>

<script setup>
import { reactive, ref } from 'vue';

const ICON_EDITOR = '<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M4 4h16v16H4z" opacity="0"/><path d="M7 8h10M7 12h10M7 16h6"/></svg>';
const ICON_LINK = '<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M10 13a5 5 0 0 0 7.07 0l1.93-1.93a5 5 0 0 0-7.07-7.07L10.5 5.5"/><path d="M14 11a5 5 0 0 0-7.07 0L5 12.93a5 5 0 0 0 7.07 7.07L13.5 18.5"/></svg>';
const ICON_LOCK = '<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><rect x="5" y="11" width="14" height="9" rx="2"/><path d="M8 11V7a4 4 0 0 1 8 0v4"/></svg>';
const ICON_SECTION = '<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><rect x="4" y="4" width="16" height="6" rx="1.5"/><rect x="4" y="14" width="16" height="6" rx="1.5"/><path d="M9 17h2"/></svg>';
const ICON_USERS = '<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><circle cx="9" cy="8" r="3"/><path d="M3 20c0-3.3 2.7-6 6-6s6 2.7 6 6"/><circle cx="17" cy="9" r="2.3"/><path d="M16 14.2c2.3.4 4 2.4 4 5.8"/></svg>';
const ICON_SEARCH = '<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><circle cx="11" cy="11" r="6.5"/><path d="m20 20-3.6-3.6"/></svg>';

const features = [
  { title: 'Editor tipo Notion', desc: 'Bloques de texto, imágenes con descripción, código con copiado de un clic y enlaces entre documentos del mismo workspace.', icon: ICON_EDITOR },
  { title: 'Compartir con un link', desc: 'Genera un link y una contraseña automática por workspace. Tu cliente entra, escribe la contraseña y listo — sin cuenta, sin fricción.', icon: ICON_LINK },
  { title: 'Contraseña por documento', desc: 'Protege documentos puntuales con una contraseña propia, incluso dentro de un link que ya está desbloqueado.', icon: ICON_LOCK },
  { title: 'Secciones cifradas', desc: 'Cifra bloques específicos de contenido sensible con su propia contraseña, directo en el navegador del cliente.', icon: ICON_SECTION },
  { title: 'Equipos con roles', desc: 'Invita a tu equipo a documentar y decide a qué workspaces tiene acceso cada persona.', icon: ICON_USERS },
  { title: 'Búsqueda instantánea', desc: 'Encuentra cualquier documento o referencia dentro del workspace en segundos.', icon: ICON_SEARCH },
];

const ICON_CHECK = '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><path d="M20 6 9 17l-5-5"/></svg>';
const ICON_CROSS = '<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><path d="M18 6 6 18M6 6l12 12"/></svg>';

const comparison = [
  { label: 'Precio', grivox: 'Gratis, sin límites de uso', gitbook: 'Plan gratis limitado, de pago para equipos', confluence: 'De pago por usuario desde el inicio' },
  { label: 'Compartir con un cliente sin que cree una cuenta', grivox: true, gitbook: 'Parcial, requiere hacerlo público', confluence: false },
  { label: 'Contraseña por documento individual', grivox: true, gitbook: false, confluence: false },
  { label: 'Cifrado de secciones dentro de un documento', grivox: true, gitbook: false, confluence: false },
  { label: 'Tiempo de configuración', grivox: 'Minutos', gitbook: 'Minutos a horas', confluence: 'Horas, pensado para equipos de IT' },
  { label: 'Pensado para', grivox: 'Freelancers, agencias y equipos chicos', gitbook: 'Documentación de producto y APIs', confluence: 'Wikis corporativos grandes' },
];

const steps = [
  { title: 'Crea tu cuenta gratis', desc: 'Regístrate y arma tus workspaces por proyecto o por cliente.' },
  { title: 'Documenta sin fricción', desc: 'Usa el editor de bloques para escribir, capturar pantallas y guardar comandos.' },
  { title: 'Comparte el link', desc: 'Genera el link protegido y envíaselo a tu cliente. Así de simple.' },
];

const feedback = reactive({ name: '', email: '', message: '' });
const feedbackSent = ref(false);

function onSendFeedback() {
  const subject = encodeURIComponent(`Feedback de Grivox — ${feedback.name}`);
  const body = encodeURIComponent(`${feedback.message}\n\n— ${feedback.name} (${feedback.email})`);
  window.location.href = `mailto:torrespjgt@gmail.com?subject=${subject}&body=${body}`;
  feedbackSent.value = true;
}
</script>

<style>
* { box-sizing: border-box; }
html, body { margin: 0; padding: 0; }
body {
  font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, Helvetica, Arial, sans-serif;
  color: #1f1c2e;
  background: #ffffff;
}
a { text-decoration: none; color: inherit; }
h1, h2, h3 { margin: 0; }
p { margin: 0; }

.page { overflow-x: hidden; }

.nav {
  position: sticky;
  top: 0;
  background: rgba(255, 255, 255, 0.85);
  backdrop-filter: blur(10px);
  border-bottom: 1px solid #ececf3;
  z-index: 20;
}
.nav-inner {
  max-width: 1120px;
  margin: 0 auto;
  padding: 16px 24px;
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 24px;
}
.brand { display: flex; align-items: center; gap: 8px; }
.brand-dot {
  width: 11px;
  height: 11px;
  border-radius: 50%;
  background: linear-gradient(135deg, #6c5ce7, #a29bfe);
  flex-shrink: 0;
}
.brand-name { font-size: 17px; font-weight: 800; letter-spacing: -0.01em; }
.nav-links { display: flex; gap: 28px; font-size: 14px; color: #57546b; }
.nav-links a:hover { color: #1f1c2e; }
.nav-cta {
  background: #1f1c2e;
  color: white;
  padding: 9px 18px;
  border-radius: 999px;
  font-size: 13.5px;
  font-weight: 600;
  white-space: nowrap;
}
.nav-cta:hover { background: #6c5ce7; }

.hero {
  max-width: 1120px;
  margin: 0 auto;
  padding: 72px 24px 40px;
  display: grid;
  grid-template-columns: 1.1fr 0.9fr;
  gap: 56px;
  align-items: center;
}
.badge {
  display: inline-block;
  background: #efebff;
  color: #6c5ce7;
  font-size: 12.5px;
  font-weight: 700;
  padding: 7px 14px;
  border-radius: 999px;
  margin-bottom: 22px;
}
.hero h1 {
  font-size: 44px;
  line-height: 1.12;
  font-weight: 800;
  letter-spacing: -0.02em;
  margin-bottom: 20px;
}
.hero-sub {
  font-size: 17px;
  line-height: 1.6;
  color: #57546b;
  margin-bottom: 30px;
  max-width: 520px;
}
.hero-actions { display: flex; gap: 14px; flex-wrap: wrap; }
.btn-primary {
  background: linear-gradient(135deg, #6c5ce7, #8a7ef8);
  color: white;
  font-weight: 700;
  font-size: 15px;
  padding: 13px 24px;
  border-radius: 10px;
  box-shadow: 0 10px 24px rgba(108, 92, 231, 0.28);
}
.btn-primary:hover { box-shadow: 0 14px 30px rgba(108, 92, 231, 0.36); }
.btn-primary.large { padding: 16px 32px; font-size: 16px; }
.btn-secondary {
  font-weight: 700;
  font-size: 15px;
  padding: 13px 24px;
  border-radius: 10px;
  border: 1px solid #e3e2f0;
  color: #1f1c2e;
}
.btn-secondary:hover { background: #faf9fc; }

.hero-card {
  border-radius: 16px;
  box-shadow: 0 30px 60px rgba(30, 25, 60, 0.18);
  border: 1px solid #ececf3;
  overflow: hidden;
  transform: perspective(1200px) rotateY(-4deg);
}
.hero-card img {
  display: block;
  width: 100%;
  height: auto;
}

.logos {
  text-align: center;
  padding: 8px 24px 56px;
  color: #9a98ab;
  font-size: 13.5px;
}

.section-head { max-width: 640px; margin: 0 auto 44px; text-align: center; }
.section-tag {
  display: inline-block;
  font-size: 12.5px;
  font-weight: 700;
  color: #6c5ce7;
  text-transform: uppercase;
  letter-spacing: 0.06em;
  margin-bottom: 12px;
}
.section-head h2 { font-size: 32px; font-weight: 800; letter-spacing: -0.01em; }
.section-sub { margin-top: 14px; color: #57546b; font-size: 15.5px; line-height: 1.6; }
.section-head.dark h2 { color: white; }
.section-tag.light { color: #b9b4f0; }
.section-sub.light { color: #c7c4dd; }

.features { max-width: 1120px; margin: 0 auto; padding: 64px 24px; }
.features-grid {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 22px;
}
.feature-card {
  border: 1px solid #ececf3;
  border-radius: 16px;
  padding: 26px;
  transition: box-shadow 0.18s, transform 0.18s;
}
.feature-card:hover {
  box-shadow: 0 16px 32px rgba(30, 25, 60, 0.08);
  transform: translateY(-2px);
}
.feature-icon {
  width: 44px;
  height: 44px;
  border-radius: 12px;
  background: #efebff;
  color: #6c5ce7;
  display: flex;
  align-items: center;
  justify-content: center;
  margin-bottom: 16px;
}
.feature-card h3 { font-size: 17px; font-weight: 700; margin-bottom: 8px; }
.feature-card p { font-size: 14.5px; line-height: 1.6; color: #57546b; }

.security { background: #faf9fc; padding: 72px 24px; }
.security-grid {
  max-width: 1120px;
  margin: 0 auto;
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 22px;
}
.security-card {
  background: white;
  border-radius: 16px;
  padding: 28px;
  border: 1px solid #ececf3;
  min-width: 0;
}
.security-step {
  display: inline-block;
  font-size: 13px;
  font-weight: 800;
  color: #6c5ce7;
  background: #efebff;
  padding: 4px 10px;
  border-radius: 999px;
  margin-bottom: 14px;
}
.security-card h3 { font-size: 17px; font-weight: 700; margin-bottom: 10px; }
.security-card p { font-size: 14.5px; line-height: 1.6; color: #57546b; margin-bottom: 16px; }
.mac-frame {
  border-radius: 10px;
  overflow: hidden;
  border: 1px solid #ececf3;
  box-shadow: 0 8px 20px rgba(30, 25, 60, 0.08);
}
.mac-frame-bar {
  display: flex;
  align-items: center;
  gap: 6px;
  padding: 9px 12px;
  background: #2b2838;
}
.mac-frame-bar .dot {
  width: 10px;
  height: 10px;
  border-radius: 50%;
}
.mac-frame-bar .dot.red { background: #ff5f56; }
.mac-frame-bar .dot.yellow { background: #ffbd2e; }
.mac-frame-bar .dot.green { background: #27c93f; }
.mac-frame-img {
  display: block;
  width: 100%;
  aspect-ratio: 16 / 10;
  object-fit: cover;
  object-position: top;
}

.compare {
  position: relative;
  background: linear-gradient(160deg, #1f1c2e, #2c2845 55%, #3a2f63);
  padding: 80px 24px;
  overflow: hidden;
}
.compare-glow {
  position: absolute;
  border-radius: 50%;
  filter: blur(70px);
  pointer-events: none;
}
.compare-glow.glow-1 { width: 380px; height: 380px; background: rgba(108, 92, 231, 0.35); top: -120px; left: -100px; }
.compare-glow.glow-2 { width: 320px; height: 320px; background: rgba(162, 155, 254, 0.2); bottom: -120px; right: -80px; }
.compare-table {
  position: relative;
  z-index: 1;
  max-width: 980px;
  margin: 0 auto;
  background: rgba(255, 255, 255, 0.04);
  border: 1px solid rgba(255, 255, 255, 0.1);
  border-radius: 18px;
  overflow: hidden;
  backdrop-filter: blur(6px);
}
.compare-row {
  display: grid;
  grid-template-columns: 1.6fr 1fr 1fr 1fr;
  align-items: center;
  padding: 16px 22px;
  border-bottom: 1px solid rgba(255, 255, 255, 0.08);
}
.compare-row:last-child { border-bottom: none; }
.compare-row > span { font-size: 13.5px; color: #d8d6ea; text-align: center; }
.compare-row .row-label { text-align: left; color: white; font-weight: 600; font-size: 14px; }
.compare-head { background: rgba(255, 255, 255, 0.04); }
.compare-head span { font-weight: 800; font-size: 14px; color: white; }
.col-grivox { position: relative; }
.compare-row .col-grivox { background: rgba(108, 92, 231, 0.14); border-radius: 10px; }
.compare-head .col-grivox { color: #c9c2ff; }
.cell-icon {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  width: 26px;
  height: 26px;
  border-radius: 50%;
}
.cell-icon.yes { background: rgba(108, 92, 231, 0.25); color: #b9b4f0; }
.cell-icon.no { background: rgba(255, 255, 255, 0.06); color: #6f6c85; }
.cell-text.muted { color: #9b98b3; }
.compare-cta { text-align: center; margin-top: 40px; position: relative; z-index: 1; }

.how { max-width: 1120px; margin: 0 auto; padding: 72px 24px; }
.how-grid {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 22px;
}
.how-card {
  position: relative;
  padding: 30px 24px;
  border-radius: 16px;
  background: linear-gradient(160deg, #fbfaff, #f3f1fe);
  border: 1px solid #ececf3;
}
.how-number {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  width: 32px;
  height: 32px;
  border-radius: 50%;
  background: #1f1c2e;
  color: white;
  font-weight: 700;
  font-size: 14px;
  margin-bottom: 16px;
}
.how-card h3 { font-size: 16.5px; font-weight: 700; margin-bottom: 8px; }
.how-card p { font-size: 14.5px; line-height: 1.6; color: #57546b; }

.feedback { max-width: 640px; margin: 0 auto; padding: 72px 24px; }
.feedback-form {
  display: flex;
  flex-direction: column;
  gap: 14px;
}
.feedback-row {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 14px;
}
.feedback-form input,
.feedback-form textarea {
  width: 100%;
  padding: 12px 14px;
  border: 1px solid #e3e2f0;
  border-radius: 10px;
  font-size: 14.5px;
  font-family: inherit;
  color: #1f1c2e;
  resize: vertical;
}
.feedback-form input:focus,
.feedback-form textarea:focus {
  outline: none;
  border-color: #6c5ce7;
  box-shadow: 0 0 0 3px rgba(108, 92, 231, 0.12);
}
.feedback-form .btn-primary {
  border: none;
  cursor: pointer;
  align-self: flex-start;
}
.feedback-sent {
  font-size: 13.5px;
  color: #2d9d5f;
  font-weight: 600;
}

.cta {
  position: relative;
  max-width: 760px;
  margin: 30px auto 90px;
  padding: 56px 32px;
  text-align: center;
  background: linear-gradient(135deg, #1f1c2e, #34304f);
  border-radius: 24px;
  color: white;
  overflow: hidden;
}
.cta h2 { position: relative; z-index: 1; font-size: 28px; font-weight: 800; margin-bottom: 12px; }
.cta p { position: relative; z-index: 1; font-size: 15.5px; color: #c7c4dd; margin-bottom: 28px; }
.cta .btn-primary { position: relative; z-index: 1; }
.cta .compare-glow.glow-1 { width: 260px; height: 260px; top: -90px; left: -60px; }
.cta .compare-glow.glow-2 { width: 220px; height: 220px; bottom: -90px; right: -60px; }

.footer {
  border-top: 1px solid #ececf3;
  padding: 32px 24px 48px;
  text-align: center;
  color: #9a98ab;
  font-size: 13.5px;
}
.footer .brand { justify-content: center; margin-bottom: 10px; }
.footer p { max-width: 420px; margin: 0 auto; }

@media (max-width: 880px) {
  .nav-links { display: none; }
  .hero { grid-template-columns: 1fr; padding-top: 48px; }
  .hero h1 { font-size: 32px; }
  .features-grid, .security-grid, .how-grid { grid-template-columns: 1fr; }
  .compare-row { grid-template-columns: 1fr; gap: 6px; text-align: left; padding: 14px 16px; }
  .compare-row > span { text-align: left; }
  .compare-head { display: none; }
  .compare-row .row-label { margin-bottom: 4px; }
  .compare-row .col-grivox { padding: 4px 8px; }
  .compare-row .col-grivox::before { content: 'Grivox: '; font-weight: 700; color: #c9c2ff; }
  .feedback-row { grid-template-columns: 1fr; }
}
</style>
