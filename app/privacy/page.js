import SiteHeader from "@/components/SiteHeader";
import SiteFooter from "@/components/SiteFooter";

export const metadata = {
  title: "Aviso de Privacidad",
  description: "Aviso de privacidad de LearciNet Workspace, Smart Mail, Smart Mail Enterprise y el sitio learcinet.com.",
  alternates: { canonical: "/privacy" },
};

export default function PrivacyPage() {
  return (
    <>
      <SiteHeader />
      <main className="legal-page">
        <header className="legal-hero section">
          <p className="eyebrow">Información legal</p>
          <h1>Aviso de Privacidad</h1>
          <p className="legal-updated">Última actualización: diciembre de 2026</p>
        </header>
        <article className="legal-content section">
          <p>Este Aviso de Privacidad aplica a los servicios de <strong>LearciNet Workspace</strong> (workspace.learcinet.com), incluidos Smart Mail y Smart Mail Enterprise, y al sitio learcinet.com.</p>
          <section>
            <h2>Responsable de tus datos personales</h2>
            <p><strong>Edder Learci Mora Ponce</strong>, persona física con actividad empresarial, que opera con el nombre comercial <strong>LearciNet</strong> (en adelante, «LearciNet»), es responsable del tratamiento de tus datos personales.</p>
            <ul>
              <li><strong>Domicilio:</strong> Calle Poniente 25 núm. 292, Colonia La Perla, C.P. 57820, Nezahualcóyotl, Estado de México, México.</li>
              <li><strong>Correo de contacto:</strong> <a href="mailto:contacto@learcinet.com">contacto@learcinet.com</a></li>
              <li><strong>Sitio web:</strong> <a href="https://learcinet.com">learcinet.com</a></li>
            </ul>
          </section>
          <section>
            <h2>Datos personales que tratamos</h2>
            <p>LearciNet trata los datos que tú nos das al crear tu cuenta, contratar un plan o usar los servicios. <strong>No tratamos datos personales sensibles.</strong></p>
            <div className="legal-table">
              <table>
                <thead>
                  <tr><th>Categoría</th><th>Datos</th></tr>
                </thead>
                <tbody>
                  <tr><td>Identificación y contacto</td><td>Nombre, correo electrónico, identificador y foto de perfil de tu cuenta de Google (si inicias sesión con Google).</td></tr>
                  <tr><td>Formulario de contacto</td><td>Nombre, empresa o proyecto, correo electrónico, teléfono o WhatsApp y el mensaje que nos envías desde learcinet.com.</td></tr>
                  <tr><td>Cuenta y uso</td><td>Workspace al que perteneces, rol, permisos, actividad dentro de la aplicación y registros de auditoría.</td></tr>
                  <tr><td>Identidad comercial</td><td>Nombre comercial, logotipo, colores, teléfono, sitio web, domicilio y datos legales que captures para tu workspace.</td></tr>
                  <tr><td>Cuentas de envío</td><td>Direcciones de correo remitentes y las autorizaciones (tokens OAuth) que otorgas para enviar correo desde Gmail.</td></tr>
                  <tr><td>Facturación</td><td>Estado de tu suscripción y montos cobrados. Los datos de tu tarjeta los recibe y guarda <strong>Stripe</strong>; LearciNet no los almacena.</td></tr>
                  <tr><td>Datos fiscales</td><td>RFC, nombre o razón social, régimen fiscal, código postal y correo, solo si solicitas un CFDI.</td></tr>
                  <tr><td>Técnicos</td><td>Dirección IP, navegador, fecha y hora de acceso, y cookies necesarias para mantener tu sesión.</td></tr>
                </tbody>
              </table>
            </div>
            <p><strong>Datos de tus destinatarios.</strong> Las listas de contactos y audiencias que cargas para tus campañas, y sus métricas de entrega y apertura, son datos de los que <strong>tú eres responsable</strong>. LearciNet solo los trata por cuenta tuya, como encargado, para prestarte el servicio. Tú debes contar con el aviso de privacidad y el consentimiento que la ley te exija frente a esas personas.</p>
          </section>
          <section>
            <h2>Para qué usamos tus datos</h2>
            <p><strong>Finalidades necesarias</strong> para el servicio que contratas (no requieren tu consentimiento adicional):</p>
            <ol>
              <li>Crear y administrar tu cuenta y tu workspace, y autenticar tu acceso.</li>
              <li>Prestar los servicios de Smart Mail y Smart Mail Enterprise: campañas, envíos, programación, reportes y auditoría.</li>
              <li>Cobrar tu suscripción, gestionar la prueba gratuita, renovaciones, cancelaciones e invitaciones.</li>
              <li>Emitir los comprobantes fiscales (CFDI) que solicites y cumplir obligaciones fiscales.</li>
              <li>Darte soporte, responder las solicitudes y cotizaciones que nos envías por el formulario de contacto, y enviarte avisos sobre tu cuenta, tu suscripción, cambios del servicio o de este aviso.</li>
              <li>Mantener la seguridad del servicio, prevenir fraudes y abusos, y atender requerimientos de autoridad.</li>
            </ol>
            <p><strong>Finalidades adicionales</strong> (puedes negarte sin que afecte el servicio):</p>
            <ol>
              <li>Enviarte información sobre nuevos productos, promociones y novedades de LearciNet.</li>
              <li>Pedirte tu opinión para mejorar nuestros servicios.</li>
            </ol>
            <p>Si no quieres que usemos tus datos para estas finalidades adicionales, escríbenos a <a href="mailto:contacto@learcinet.com">contacto@learcinet.com</a> con el asunto «No usar mis datos para fines adicionales». También puedes darte de baja con el enlace que incluye cada correo promocional.</p>
          </section>
          <section>
            <h2>Con quién compartimos tus datos</h2>
            <p>LearciNet <strong>no vende ni renta</strong> tus datos personales. Para prestar el servicio usa proveedores que los tratan solo por cuenta de LearciNet y conforme a sus instrucciones, algunos fuera de México:</p>
            <div className="legal-table">
              <table>
                <thead>
                  <tr><th>Proveedor</th><th>Para qué</th><th>Ubicación</th></tr>
                </thead>
                <tbody>
                  <tr><td>Stripe</td><td>Procesar pagos y suscripciones</td><td>Estados Unidos y otros países</td></tr>
                  <tr><td>Google</td><td>Inicio de sesión y envío de correo mediante Gmail, cuando tú lo autorizas</td><td>Estados Unidos y otros países</td></tr>
                  <tr><td>Hostinger</td><td>Alojamiento de la aplicación y la base de datos</td><td>Estados Unidos</td></tr>
                  <tr><td>Resend</td><td>Envío de los mensajes del formulario de contacto</td><td>Estados Unidos</td></tr>
                  <tr><td>Proveedor de facturación electrónica</td><td>Timbrar los CFDI que solicites</td><td>México</td></tr>
                </tbody>
              </table>
            </div>
            <p>LearciNet solo transferirá tus datos a terceros sin tu consentimiento en los casos que permite el artículo 36 de la Ley Federal de Protección de Datos Personales en Posesión de los Particulares, por ejemplo para atender un requerimiento de autoridad competente. Fuera de esos casos, <strong>no realiza transferencias que requieran tu consentimiento</strong>; si eso cambia, te lo pediremos antes.</p>
          </section>
          <section>
            <h2>Uso de datos de Google</h2>
            <p>Cuando inicias sesión con Google o conectas una cuenta de Gmail para enviar correo, LearciNet solo accede a los datos y permisos que tú autorizas. El uso y la transferencia de información obtenida mediante las APIs de Google se limita a proporcionar o mejorar las funciones visibles para ti y cumple la <a href="https://developers.google.com/terms/api-services-user-data-policy" target="_blank" rel="noopener noreferrer">Política de Datos de Usuario de los Servicios de API de Google</a>, incluidos sus requisitos de Uso Limitado. LearciNet no lee el contenido de tu correo, no usa esos datos para publicidad y no los vende.</p>
          </section>
          <section>
            <h2>Seguridad y conservación</h2>
            <p>LearciNet aplica medidas técnicas y organizativas razonables para proteger tus datos contra acceso no autorizado, alteración, pérdida o divulgación. Conserva tus datos mientras tu cuenta esté activa o el tiempo necesario para prestar el servicio y cumplir obligaciones legales, como las fiscales.</p>
          </section>
          <section>
            <h2>Tus derechos y cómo ejercerlos</h2>
            <p>Puedes <strong>acceder</strong> a tus datos, <strong>rectificarlos</strong> si son inexactos, <strong>cancelarlos</strong> y <strong>oponerte</strong> a su uso para fines específicos (derechos ARCO). También puedes <strong>revocar tu consentimiento</strong> o <strong>limitar</strong> el uso de tus datos.</p>
            <p>Para hacerlo, escribe a <a href="mailto:contacto@learcinet.com">contacto@learcinet.com</a> con:</p>
            <ol>
              <li>Tu nombre y el correo de tu cuenta.</li>
              <li>Una copia de una identificación oficial, o el documento que acredite a tu representante.</li>
              <li>Qué derecho quieres ejercer y sobre qué datos.</li>
              <li>Cualquier documento que ayude a localizar tus datos; para una rectificación, el dato correcto.</li>
            </ol>
            <p>Te responderemos en un plazo máximo de <strong>20 días</strong> desde que recibamos tu solicitud. Si procede, la aplicaremos dentro de los <strong>15 días</strong> siguientes a nuestra respuesta. Ambos plazos podrán ampliarse una vez por un periodo igual cuando se justifique.</p>
            <p>Algunos datos no podrán cancelarse de inmediato si la ley nos obliga a conservarlos, por ejemplo los vinculados a comprobantes fiscales.</p>
            <p>Si consideras que tus derechos no fueron atendidos, puedes acudir a la Secretaría Anticorrupción y Buen Gobierno, autoridad en la materia.</p>
          </section>
          <section>
            <h2>Cookies y tecnologías similares</h2>
            <p>LearciNet usa solo cookies necesarias para iniciar y mantener tu sesión y para recordar preferencias como el tema claro u oscuro. Sin ellas el servicio no funciona. <strong>No usa cookies de analítica ni de publicidad.</strong> Si eso cambia, este aviso indicará cuáles y cómo desactivarlas.</p>
          </section>
          <section>
            <h2>Cambios a este aviso</h2>
            <p>LearciNet podrá actualizar este aviso por cambios en la ley o en sus servicios. Publicará la versión vigente en learcinet.com con su fecha de actualización, y si el cambio es relevante te avisará por correo electrónico o dentro de la aplicación.</p>
          </section>
        </article>
      </main>
      <SiteFooter />
    </>
  );
}
