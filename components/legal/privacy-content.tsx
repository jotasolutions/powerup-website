import { COMPANY, SITE_URL_REF } from "@/components/legal/company-copy"

const LAST_UPDATED = "16 de diciembre de 2026"

type Row = readonly string[]

function LegalTable({ head, rows }: { head: Row; rows: readonly Row[] }) {
  return (
    <div className="overflow-x-auto rounded-2xl border border-slate-200">
      <table className="w-full border-collapse text-left text-sm sm:text-base">
        <thead>
          <tr className="border-b border-slate-200 bg-slate-50">
            {head.map((cell) => (
              <th key={cell} className="px-4 py-3 font-medium text-slate-900">
                {cell}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {rows.map((row) => (
            <tr key={row.join("|")} className="border-b border-slate-200 last:border-b-0 align-top">
              {row.map((cell, index) => (
                <td key={index} className="px-4 py-3">
                  {cell}
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}

/** Third parties that process personal data on behalf of PowerUp Menu. */
const PROCESSORS_HEAD = ["Proveedor", "Para qué lo usamos", "Datos", "Base jurídica", "Ubicación"] as const

const PROCESSORS_WEB: readonly Row[] = [
  [
    "Google Tag Manager y Google Analytics 4 (Google)",
    "Medir cómo se usa este sitio web: páginas vistas, clics y formularios enviados",
    "Identificadores de cookies, IP, datos del navegador y del dispositivo, páginas visitadas y clics",
    "Consentimiento (cookies analíticas)",
    "Google; posible transferencia a EE. UU.",
  ],
  [
    "Píxel de Meta (Meta Platforms)",
    "Medir el resultado de nuestros anuncios en Facebook e Instagram y crear audiencias",
    "Identificadores de cookies, IP, datos del navegador, páginas visitadas y clics de alta",
    "Consentimiento (cookies de marketing)",
    "Meta; posible transferencia a EE. UU.",
  ],
  [
    "Píxel de OpenAI",
    "Medir el resultado de nuestros anuncios en ChatGPT",
    "Identificadores del navegador, páginas visitadas y clics de alta",
    "Consentimiento (cookies de marketing)",
    "OpenAI; posible transferencia a EE. UU.",
  ],
  [
    "Umami (alojado por PowerUp Menu)",
    "Contar visitas y clics de forma agregada, sin cookies",
    "Página visitada, origen de la visita y datos técnicos del navegador, sin cookies ni identificadores guardados en tu dispositivo",
    "Interés legítimo en conocer el uso agregado del sitio",
    "Servidores de Amazon Web Services en la UE (París)",
  ],
  [
    "Vercel (Web Analytics y Speed Insights)",
    "Alojar este sitio web, contar visitas sin cookies y medir su rendimiento",
    "IP, datos técnicos del navegador y páginas visitadas",
    "Interés legítimo en prestar un sitio web seguro y rápido",
    "Vercel; posible transferencia a EE. UU.",
  ],
  [
    "Google Maps Platform (Google)",
    "Buscar tu restaurante en el formulario del análisis de carta",
    "Lo que escribes en el buscador, IP y datos del navegador",
    "Aplicación de medidas precontractuales a petición tuya",
    "Google; posible transferencia a EE. UU.",
  ],
  [
    "Tally",
    "Formulario de la página para colaboradores (fotografía y vídeo)",
    "Los datos que escribas en el formulario",
    "Consentimiento y aplicación de medidas precontractuales",
    "Tally",
  ],
  [
    "WhatsApp (Meta Platforms)",
    "Responderte cuando nos escribes por WhatsApp desde los botones del sitio",
    "Número de teléfono, nombre de perfil y contenido de los mensajes",
    "Interés legítimo en atender tu consulta y, si eres cliente, ejecución del contrato",
    "Meta; posible transferencia a EE. UU.",
  ],
]

const PROCESSORS_SERVICE: readonly Row[] = [
  [
    "Amazon Web Services",
    "Alojar el panel de administración, la API, la base de datos, las cartas y los archivos que subes; traducir la carta al catalán",
    "Todos los datos de tu cuenta y de tu restaurante",
    "Ejecución del contrato",
    "Unión Europea (París). Las imágenes de las cartas se guardan en Londres (Reino Unido)",
  ],
  [
    "Clerk",
    "Registro e inicio de sesión en el panel",
    "Nombre, email, teléfono si lo indicas, credenciales de acceso, IP y datos del dispositivo",
    "Ejecución del contrato",
    "Clerk; posible transferencia a EE. UU.",
  ],
  [
    "Stripe",
    "Cobrar tu suscripción y gestionar las facturas",
    "Nombre, email, datos de facturación y de pago (no guardamos el número de tu tarjeta)",
    "Ejecución del contrato y cumplimiento de obligaciones legales",
    "Stripe; posible transferencia a EE. UU.",
  ],
  [
    "Brevo",
    "Enviar emails sobre tu cuenta y el servicio y, si no te has opuesto, comunicaciones sobre PowerUp Menu",
    "Nombre, email, teléfono de WhatsApp y datos de uso de la cuenta",
    "Ejecución del contrato (emails del servicio) e interés legítimo (comunicaciones a clientes)",
    "Brevo (UE)",
  ],
  [
    "Resend",
    "Enviar algunos emails del servicio, como el aviso de fin del periodo de prueba o de un pago fallido",
    "Nombre, email y contenido del aviso",
    "Ejecución del contrato",
    "Resend; posible transferencia a EE. UU.",
  ],
  [
    "WhatsApp vía Evolution API (alojado por PowerUp Menu)",
    "Enviarte por WhatsApp avisos, informes y ayuda sobre tu cuenta",
    "Número de teléfono, nombre y contenido de los mensajes",
    "Ejecución del contrato e interés legítimo",
    "Servidores de Amazon Web Services en la UE (París); WhatsApp es un servicio de Meta",
  ],
  [
    "Google Gemini (Google)",
    "Importar tu carta desde fotos o PDF, revisarla y generar descripciones, ingredientes, alérgenos, promociones, colores de marca y mejoras de las fotos de los platos",
    "El contenido de la carta y los archivos que subes",
    "Ejecución del contrato",
    "Google; posible transferencia a EE. UU.",
  ],
  [
    "OpenAI",
    "Generar imágenes de platos y promociones, y preparar el análisis de carta que nos pides",
    "El contenido de la carta y los archivos que subes; en el análisis de carta, también tu nombre y email",
    "Ejecución del contrato o, en el análisis de carta, aplicación de medidas precontractuales",
    "OpenAI; posible transferencia a EE. UU.",
  ],
  [
    "Anthropic",
    "Obtener el color principal de la foto de perfil de Instagram de tu restaurante",
    "La imagen de perfil pública que indicas",
    "Ejecución del contrato",
    "Anthropic; posible transferencia a EE. UU.",
  ],
  [
    "DeepL",
    "Traducir el contenido de tu carta a otros idiomas",
    "Los textos de la carta",
    "Ejecución del contrato",
    "DeepL (UE)",
  ],
  [
    "Google Business Profile (Google)",
    "Conectar y sincronizar la ficha de Google de tu restaurante, si lo autorizas",
    "Los datos de la ficha y de la cuenta de Google que conectas",
    "Ejecución del contrato",
    "Google; posible transferencia a EE. UU.",
  ],
  [
    "Sentry",
    "Detectar y corregir errores del panel y de las cartas, incluida la grabación de algunas sesiones con errores",
    "Datos técnicos del navegador, IP, acciones previas al error y un identificador de sesión",
    "Interés legítimo en mantener el servicio sin errores",
    "Sentry; transferencia a EE. UU.",
  ],
  [
    "Microsoft Clarity (Microsoft)",
    "Entender cómo se usa el panel con mapas de calor y grabaciones de sesión, para mejorarlo",
    "Clics, movimientos y desplazamiento en el panel, datos del dispositivo y un identificador seudónimo de usuario",
    "Consentimiento",
    "Microsoft; posible transferencia a EE. UU.",
  ],
  [
    "Google Tag Manager y píxel de Meta en el panel",
    "Medir los registros que llegan desde nuestros anuncios",
    "Identificadores de cookies, IP, datos del navegador y eventos de registro",
    "Consentimiento",
    "Google y Meta; posible transferencia a EE. UU.",
  ],
  [
    "Umami en el panel (alojado por PowerUp Menu)",
    "Contar visitas al panel y mostrarte las estadísticas de visitas de tu carta",
    "Páginas visitadas y datos técnicos del navegador, de forma agregada y sin cookies",
    "Interés legítimo y ejecución del contrato",
    "Servidores de Amazon Web Services en la UE (París)",
  ],
  [
    "Vercel y Neon",
    "Alojar el asistente de alta de la página web del restaurante y guardar los datos del alta",
    "Nombre de contacto, WhatsApp, email e identificadores de Stripe",
    "Ejecución del contrato",
    "Vercel y Neon; posible transferencia a EE. UU.",
  ],
  [
    "PostHog",
    "Medir el uso del asistente de alta de la página web del restaurante",
    "Un identificador interno del alta y los pasos completados; no recibe tu nombre ni tu WhatsApp",
    "Consentimiento",
    "PostHog (UE)",
  ],
]

const COOKIES_HEAD = ["Nombre", "Proveedor", "Finalidad", "Tipo", "Duración"] as const

const COOKIES: readonly Row[] = [
  [
    "cookie-consent",
    "PowerUp Menu",
    "Guardar tu elección sobre las cookies",
    "Técnica (almacenamiento local)",
    "Hasta que la borres; la elección caduca a los 12 meses",
  ],
  [
    "cookie-consent-visitor-id",
    "PowerUp Menu",
    "Identificador aleatorio de tu elección de cookies. No sale de tu navegador",
    "Técnica (almacenamiento local)",
    "Hasta que la borres",
  ],
  [
    "pu_consent",
    "PowerUp Menu",
    "Compartir tu elección de cookies entre los sitios de powerup.menu para que no te la pidamos dos veces. Solo guarda el sí o el no de cada categoría y la fecha",
    "Técnica (cookie)",
    "12 meses",
  ],
  [
    "powerup_attribution",
    "PowerUp Menu",
    "Recordar la campaña por la que llegaste (parámetros utm y de clic) para añadirla a los enlaces de registro",
    "Técnica (almacenamiento local)",
    "Hasta que la borres o llegues por otra campaña",
  ],
  [
    "_ga, _ga_<id>",
    "Google",
    "Distinguir visitantes y sesiones en Google Analytics",
    "Analítica (cookie)",
    "Hasta 2 años",
  ],
  [
    "_fbp",
    "Meta",
    "Identificar el navegador para medir y mostrar anuncios",
    "Marketing (cookie)",
    "3 meses",
  ],
  [
    "Cookies del píxel de OpenAI",
    "OpenAI",
    "Medir el resultado de los anuncios en ChatGPT",
    "Marketing",
    "Según OpenAI",
  ],
]

export function PrivacyContent() {
  return (
    <>
      <p>
        <strong>Última actualización:</strong> {LAST_UPDATED}.
      </p>
      <p>
        PowerUp Menu te informa sobre su Política de privacidad respecto al tratamiento y la
        protección de los datos personales de usuarios y clientes que puedan recogerse al navegar
        por el sitio web {SITE_URL_REF}, al usar el panel de administración de PowerUp Menu o al
        contratar sus servicios.
      </p>
      <p>
        El Responsable garantiza el cumplimiento de la normativa vigente en materia de protección de
        datos personales, recogida en la Ley Orgánica 3/2018, de 5 de diciembre, de Protección de
        Datos Personales y garantía de los derechos digitales (LOPDGDD), en el Reglamento (UE)
        2016/679 del Parlamento Europeo y del Consejo, de 27 de abril de 2016 (RGPD), y en la Ley
        34/2002, de 11 de julio, de servicios de la sociedad de la información y de comercio
        electrónico (LSSI-CE).
      </p>
      <p>
        Esta política se completa con los <a href="/terms">Términos y condiciones</a>.
      </p>

      <section className="space-y-4">
        <h2>Identidad del responsable</h2>
        <ul>
          <li>{COMPANY.legalName}</li>
          <li>CIF: {COMPANY.cif}</li>
          <li>Domicilio: {COMPANY.addressDisplay}</li>
          <li>
            Email: <a href={`mailto:${COMPANY.email}`}>{COMPANY.email}</a>
          </li>
          <li>
            Teléfono / WhatsApp:{" "}
            <a href={`tel:${COMPANY.telephone}`}>{COMPANY.telephoneDisplay}</a>
          </li>
          <li>
            Sitio web: <a href={SITE_URL_REF}>{SITE_URL_REF}</a>
          </li>
        </ul>
      </section>

      <section className="space-y-4">
        <h3>Principios aplicados al tratamiento</h3>
        <p>
          En el tratamiento de tus datos personales, el Responsable aplicará los siguientes
          principios conforme al RGPD:
        </p>
        <ul>
          <li>
            Licitud, lealtad y transparencia: se pedirá el consentimiento cuando sea necesario para
            el tratamiento.
          </li>
          <li>
            Minimización de datos: solo se solicitarán los datos estrictamente necesarios para la
            finalidad correspondiente.
          </li>
          <li>
            Limitación del plazo de conservación: los datos se conservarán el tiempo necesario para
            la finalidad del tratamiento.
          </li>
          <li>
            Integridad y confidencialidad: se adoptarán medidas para garantizar la seguridad y
            confidencialidad de los datos.
          </li>
        </ul>
      </section>

      <section className="space-y-4">
        <h3>Obtención de datos personales</h3>
        <p>
          Para navegar por {SITE_URL_REF} no es necesario facilitar datos personales. Los casos en
          los que sí los facilitas son, entre otros:
        </p>
        <ul>
          <li>
            Al registrarte en el panel de PowerUp Menu y usarlo para crear y gestionar la carta de
            tu restaurante.
          </li>
          <li>
            Al pedir el análisis gratuito de tu carta: nombre, email, teléfono, nombre del
            restaurante, tu rol en él y los archivos de la carta que subes.
          </li>
          <li>
            Al contratar un plan de pago o la página web del restaurante: datos de facturación y de
            pago.
          </li>
          <li>Al contactar con nosotros por email o WhatsApp.</li>
          <li>Al rellenar el formulario de la página para colaboradores.</li>
        </ul>
        <p>
          Además, al navegar se recogen datos técnicos de forma automática, como se explica en
          «Navegación web» y en la «Política de cookies».
        </p>
      </section>

      <section className="space-y-4">
        <h3>Tus derechos</h3>
        <p>Respecto a tus datos personales, tienes derecho a:</p>
        <ul>
          <li>Solicitar el acceso a los datos almacenados</li>
          <li>Solicitar su rectificación o supresión</li>
          <li>Solicitar la limitación del tratamiento</li>
          <li>Oponerte al tratamiento</li>
          <li>Solicitar la portabilidad de los datos</li>
          <li>
            Retirar en cualquier momento el consentimiento que hayas dado, sin que ello afecte a la
            licitud del tratamiento anterior
          </li>
        </ul>
        <p>
          Para ejercer estos derechos, envía un email a{" "}
          <a href={`mailto:${COMPANY.email}`}>{COMPANY.email}</a> junto con una prueba de identidad
          válida (por ejemplo, copia del DNI o documento equivalente).
        </p>
        <p>
          Si consideras que no hemos atendido correctamente tus derechos, puedes presentar una
          reclamación ante la Agencia Española de Protección de Datos (
          <a href="https://www.aepd.es" target="_blank" rel="noopener noreferrer">
            www.aepd.es
          </a>
          ).
        </p>
      </section>

      <section className="space-y-4">
        <h3>Finalidad del tratamiento</h3>
        <p>
          Cuando te pones en contacto con el Responsable o contratas un servicio, facilitas
          información personal de la que PowerUp Menu es responsable. La usamos para:
        </p>
        <ul>
          <li>
            Crear y gestionar tu cuenta, prestar el servicio de carta digital, panel de
            administración y página web del restaurante, y darte soporte.
          </li>
          <li>Cobrar las suscripciones y emitir las facturas.</li>
          <li>
            Enviarte emails y mensajes de WhatsApp sobre tu cuenta y el servicio y, si eres cliente
            y no te has opuesto, comunicaciones sobre PowerUp Menu.
          </li>
          <li>
            Preparar el análisis gratuito de tu carta que nos pides y contactarte para comentarlo.
          </li>
          <li>
            Importar tu carta y generar contenido con herramientas de inteligencia artificial cuando
            usas esas funciones.
          </li>
          <li>
            Medir el uso del sitio web y del panel, y el resultado de nuestras campañas, cuando lo
            aceptas.
          </li>
        </ul>
        <p>
          Los datos de tu cuenta y de tu restaurante se alojan en servidores de Amazon Web Services
          situados en la Unión Europea (París). Las imágenes de las cartas se guardan en Londres
          (Reino Unido), país que cuenta con una decisión de adecuación de la Comisión Europea.
        </p>
      </section>

      <section className="space-y-4">
        <h3>Legitimación del tratamiento</h3>
        <p>Las bases jurídicas del tratamiento de tus datos son:</p>
        <ul>
          <li>
            Ejecución de un contrato o aplicación de medidas precontractuales a petición tuya: el
            registro y el inicio de sesión, la prestación del servicio, los pagos, los emails y
            mensajes del servicio y el análisis de carta que solicitas.
          </li>
          <li>
            Consentimiento: las cookies y tecnologías de analítica y de marketing del sitio web y
            del panel, incluida la grabación de sesiones del panel. Puedes retirarlo en cualquier
            momento.
          </li>
          <li>
            Interés legítimo: la medición agregada sin cookies, la seguridad y el rendimiento del
            sitio, atender las consultas que nos envías y las comunicaciones a clientes sobre
            PowerUp Menu.
          </li>
          <li>Cumplimiento de obligaciones legales, como las fiscales y contables.</li>
        </ul>
      </section>

      <section className="space-y-4">
        <h3>Categorías de datos personales</h3>
        <p>Las categorías de datos personales tratados por el Responsable son:</p>
        <ul>
          <li>Datos de identificación y de contacto (nombre, email, teléfono)</li>
          <li>Datos de tu restaurante y de su carta</li>
          <li>Datos de facturación y de la suscripción</li>
          <li>Datos de navegación y de uso del sitio web y del panel</li>
          <li>Comunicaciones que mantienes con nosotros</li>
        </ul>
      </section>

      <section className="space-y-4">
        <h3>Conservación de los datos personales</h3>
        <p>
          Los datos personales que facilites se conservarán mientras tengas una cuenta activa y,
          después, hasta que solicites su eliminación o hasta que transcurra un tiempo razonable sin
          acceso por tu parte, salvo obligaciones legales de conservación. Los datos de facturación
          se conservan durante los plazos que exige la normativa fiscal y mercantil.
        </p>
        <p>
          Los datos de Google Analytics se conservan 14 meses. Los de las cookies, durante el plazo
          indicado en la «Política de cookies».
        </p>
      </section>

      <section className="space-y-4">
        <h2>Destinatarios de los datos personales</h2>
        <p>
          No vendemos tus datos. Para prestar el servicio, contamos con proveedores que tratan datos
          por cuenta del Responsable (encargados del tratamiento) o, en el caso de las plataformas
          de publicidad, como responsables independientes. También podemos comunicar datos a las
          administraciones públicas cuando una ley lo exija.
        </p>

        <h3>En el sitio web {SITE_URL_REF}</h3>
        <LegalTable head={PROCESSORS_HEAD} rows={PROCESSORS_WEB} />

        <h3>En el panel de administración y en el servicio</h3>
        <LegalTable head={PROCESSORS_HEAD} rows={PROCESSORS_SERVICE} />
      </section>

      <section className="space-y-4">
        <h3>Transferencias internacionales de datos</h3>
        <p>
          Algunos de los proveedores anteriores, o empresas de su grupo, están en Estados Unidos o
          pueden acceder a los datos desde allí. En esos casos, la transferencia se ampara en las
          garantías previstas en el RGPD: la adhesión del proveedor al Marco de Privacidad de Datos
          UE-EE. UU. cuando la tenga o, en su defecto, las cláusulas contractuales tipo aprobadas
          por la Comisión Europea. Puedes pedirnos más información en{" "}
          <a href={`mailto:${COMPANY.email}`}>{COMPANY.email}</a>.
        </p>
      </section>

      <section className="space-y-4">
        <h3>Seguridad de los datos personales</h3>
        <p>
          Para proteger tus datos personales, el Responsable adopta las precauciones razonables y
          sigue las buenas prácticas del sector para evitar su pérdida, uso indebido, acceso no
          autorizado, revelación, alteración o destrucción.
        </p>
      </section>

      <section className="space-y-4">
        <h3>Contenido de otros sitios web</h3>
        <p>
          Las páginas de este sitio pueden incluir contenido incrustado (vídeos, imágenes, artículos,
          etc.). Ese contenido se comporta igual que si hubieras visitado el otro sitio web.
        </p>
      </section>

      <section className="space-y-4">
        <h3>Navegación web</h3>
        <p>
          Al navegar por {SITE_URL_REF} pueden recogerse datos no identificativos, como dirección IP,
          geolocalización aproximada, registro de uso de los servicios, hábitos de navegación u
          otros datos que no permiten identificarte por sí solos.
        </p>
        <p>El sitio utiliza los siguientes servicios de medición:</p>
        <ul>
          <li>
            Con tu consentimiento: Google Tag Manager y Google Analytics 4 (analítica), y los
            píxeles de Meta y de OpenAI (marketing).
          </li>
          <li>
            Sin cookies y sin necesidad de consentimiento: Umami, alojado por PowerUp Menu, y Vercel
            Web Analytics y Speed Insights. Solo cuentan visitas y rendimiento de forma agregada.
          </li>
        </ul>
      </section>

      <section className="space-y-4">
        <h2 id="cookies" className="scroll-mt-28">Política de cookies</h2>
        <p>
          Una cookie es un pequeño archivo que un sitio web guarda en tu navegador. Usamos cookies y
          tecnologías parecidas, como el almacenamiento local del navegador, para que el sitio
          funcione y, si lo aceptas, para medir su uso y el de nuestros anuncios.
        </p>
        <p>Las agrupamos en estas categorías:</p>
        <ul>
          <li>
            Necesarias: guardan tu elección sobre las cookies y la campaña por la que llegaste. No
            se pueden desactivar.
          </li>
          <li>
            Analíticas: Google Tag Manager y Google Analytics 4. Solo se cargan si las aceptas.
          </li>
          <li>
            Marketing: los píxeles de Meta y de OpenAI. Solo se cargan si aceptas las analíticas y
            las de marketing.
          </li>
          <li>Preferencias: hoy no usamos cookies de esta categoría.</li>
        </ul>
        <LegalTable head={COOKIES_HEAD} rows={COOKIES} />
        <p>
          Las duraciones de las cookies de terceros las fija cada proveedor y pueden cambiar. Puedes
          consultar sus políticas en{" "}
          <a href="https://policies.google.com/privacy" target="_blank" rel="noopener noreferrer">
            Google
          </a>
          ,{" "}
          <a href="https://www.facebook.com/privacy/policy" target="_blank" rel="noopener noreferrer">
            Meta
          </a>{" "}
          y{" "}
          <a href="https://openai.com/policies/privacy-policy" target="_blank" rel="noopener noreferrer">
            OpenAI
          </a>
          .
        </p>
        <p>
          En el panel de administración (admin.powerup.menu) se usan las cookies técnicas de inicio
          de sesión de Clerk, necesarias para entrar en tu cuenta, y, solo con tu consentimiento,
          Google Tag Manager, el píxel de Meta y Microsoft Clarity.
        </p>
        <p>
          Puedes aceptar, rechazar o cambiar tu elección cuando quieras desde el enlace «Cookies»
          del pie de página. También puedes borrar las cookies y el almacenamiento local desde los
          ajustes de tu navegador. Si retiras el consentimiento, las herramientas ya cargadas dejan
          de funcionar cuando recargas la página.
        </p>
      </section>

      <section className="space-y-4">
        <h3>Exactitud y veracidad de los datos personales</h3>
        <p>
          Te comprometes a que los datos facilitados al Responsable sean correctos, completos,
          exactos y actuales, y a mantenerlos debidamente actualizados.
        </p>
      </section>

      <section className="space-y-4">
        <h3>Aceptación y consentimiento</h3>
        <p>
          Como usuario del sitio web, declaras haber sido informado de las condiciones sobre
          protección de datos personales. Cuando el tratamiento se basa en tu consentimiento, te lo
          pedimos de forma expresa, por ejemplo en el aviso de cookies.
        </p>
      </section>

      <section className="space-y-4">
        <h3>Revocabilidad</h3>
        <p>
          Puedes retirar tu consentimiento a las cookies desde el enlace «Cookies» del pie de
          página. Para ejercer el resto de tus derechos, envía un email a{" "}
          <a href={`mailto:${COMPANY.email}`}>{COMPANY.email}</a> junto con una prueba de identidad
          válida.
        </p>
      </section>

      <section className="space-y-4">
        <h3>Cambios en la Política de privacidad</h3>
        <p>
          El Responsable se reserva el derecho de modificar esta Política de privacidad para
          adaptarla a novedades legislativas o jurisprudenciales, así como a prácticas del sector o a
          cambios en los proveedores que usa. La fecha de la última actualización figura al
          principio de esta página.
        </p>
        <p>Estas políticas estarán vigentes hasta que se sustituyan por otras debidamente publicadas.</p>
      </section>
    </>
  )
}
