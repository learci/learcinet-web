import Link from "next/link";
import SiteHeader from "@/components/SiteHeader";
import SiteFooter from "@/components/SiteFooter";

export const metadata = {
  title: "Términos y Condiciones",
  description: "Términos y condiciones de uso de LearciNet Workspace y Smart Mail Enterprise.",
  alternates: { canonical: "/terms" },
};

export default function TermsPage() {
  return (
    <>
      <SiteHeader />
      <main className="legal-page">
        <header className="legal-hero section">
          <p className="eyebrow">Información legal</p>
          <h1>Términos y Condiciones</h1>
          <p className="legal-updated">Última actualización: diciembre de 2026</p>
        </header>
        <article className="legal-content section">
          <section>
            <h2>Quiénes somos y aceptación</h2>
            <p>Estos Términos regulan el uso de <strong>LearciNet Workspace</strong> (workspace.learcinet.com), incluido <strong>Smart Mail Enterprise</strong>. Los presta <strong>Edder Learci Mora Ponce</strong>, persona física con RFC MOPE841015CB4, con nombre comercial <strong>LearciNet</strong> y domicilio en Calle Poniente 25 núm. 292, Colonia La Perla, C.P. 57820, Nezahualcóyotl, Estado de México. Contacto: <a href="mailto:contacto@learcinet.com">contacto@learcinet.com</a>.</p>
            <p>Al crear una cuenta, iniciar una prueba gratuita o contratar un plan, aceptas estos Términos y el <Link href="/privacy">Aviso de Privacidad</Link>. Si contratas en nombre de una empresa, declaras que tienes facultades para obligarla.</p>
          </section>
          <section>
            <h2>El servicio y tu cuenta</h2>
            <p>Smart Mail Enterprise es una aplicación en línea para administrar campañas de correo electrónico: remitentes, audiencias, programación, envíos, supresiones, reportes y auditoría. Los correos se envían desde las cuentas de Gmail que tú conectas y autorizas, por lo que también quedan sujetos a los límites y políticas de Google.</p>
            <ul>
              <li>Eres responsable de mantener seguras tus credenciales y de todo lo que ocurra en tu cuenta y tu workspace.</li>
              <li>La licencia de Smart Mail Enterprise es por usuario y no puede compartirse entre personas.</li>
              <li>LearciNet procura mantener el servicio disponible, pero no garantiza que funcione sin interrupciones. Podrá hacer mantenimientos, de preferencia con aviso previo.</li>
              <li>LearciNet no garantiza que tus correos lleguen a la bandeja de entrada: la entrega depende de terceros como Google y los proveedores de los destinatarios.</li>
            </ul>
          </section>
          <section>
            <h2>Precio, prueba gratuita y renovación</h2>
            <div className="legal-table">
              <table>
                <thead>
                  <tr><th>Concepto</th><th>Condición</th></tr>
                </thead>
                <tbody>
                  <tr><td>Precio</td><td><strong>MXN $1,499.00 al mes por usuario, IVA incluido.</strong></td></tr>
                  <tr><td>Prueba gratuita</td><td>3 días, <strong>una sola vez por usuario</strong>. Requiere registrar un método de pago.</td></tr>
                  <tr><td>Primer cobro</td><td>Al terminar la prueba, salvo que canceles antes.</td></tr>
                  <tr><td>Renovación</td><td>Automática cada mes, en la misma fecha, con el método de pago registrado.</td></tr>
                  <tr><td>Invitaciones</td><td>Si te invita otro cliente, tu primer cobro tiene el descuento que indique la invitación (actualmente 20 %). El descuento aplica una sola vez.</td></tr>
                  <tr><td>Pagos</td><td>Los procesa Stripe con tarjeta u otros medios que muestre el checkout.</td></tr>
                </tbody>
              </table>
            </div>
            <p>Si un cobro no se puede realizar, Stripe podrá reintentarlo. Mientras el pago siga pendiente, LearciNet podrá limitar o suspender el acceso hasta que se regularice.</p>
            <p>LearciNet podrá cambiar el precio con al menos <strong>30 días</strong> de aviso por correo. El nuevo precio aplicará a partir de la siguiente renovación, y podrás cancelar antes si no estás de acuerdo.</p>
          </section>
          <section>
            <h2>Cancelación y reembolsos</h2>
            <p><strong>Puedes cancelar en cualquier momento</strong> desde «Planes y pagos» → «Administrar suscripción», sin penalización.</p>
            <ul>
              <li>Si cancelas <strong>durante la prueba gratuita</strong>, no se te cobra nada.</li>
              <li>Si cancelas <strong>después de un cobro</strong>, la cancelación evita el siguiente cobro y <strong>conservas el acceso hasta el final del periodo ya pagado</strong>.</li>
              <li><strong>Los pagos realizados no son reembolsables</strong>, ni total ni proporcionalmente, por periodos parciales o por días sin uso. La prueba gratuita existe para que evalúes el servicio antes de pagar.</li>
            </ul>
            <p>Esto no limita los derechos que te otorga la Ley Federal de Protección al Consumidor ni los casos de cobro indebido o duplicado, que LearciNet corregirá al confirmarlos. Para cualquier aclaración escribe a <a href="mailto:contacto@learcinet.com">contacto@learcinet.com</a>.</p>
          </section>
          <section>
            <h2>Facturación fiscal (CFDI)</h2>
            <p>Si necesitas factura, escribe a <a href="mailto:contacto@learcinet.com">contacto@learcinet.com</a> <strong>dentro del mismo mes en que se realizó el cobro</strong>. Adjunta tu Constancia de Situación Fiscal e indica el uso de CFDI. Los cobros que no se facturen de forma individual se incluirán en la factura global al público en general.</p>
            <p>Si tu empresa está obligada a efectuar retenciones de impuestos, escríbenos antes de contratar para acordar cómo se documentará el pago.</p>
          </section>
          <section>
            <h2>Uso aceptable y envío de correo</h2>
            <p>Eres el único responsable del contenido que envías y de las listas de destinatarios que cargas. Al usar el servicio te comprometes a:</p>
            <ul>
              <li>Enviar correo solo a personas que te dieron su consentimiento o con quienes tienes una relación que lo justifique conforme a la ley.</li>
              <li>Incluir en cada campaña una forma clara de darse de baja y respetar las bajas y supresiones.</li>
              <li>Contar con tu propio aviso de privacidad frente a tus destinatarios.</li>
              <li>Cumplir las políticas de Google y los límites de envío de tus cuentas.</li>
            </ul>
            <p>Está prohibido usar el servicio para:</p>
            <ul>
              <li>Correo no solicitado (spam), listas compradas o datos obtenidos sin autorización.</li>
              <li>Suplantar a otra persona o empresa, phishing, fraude o software malicioso.</li>
              <li>Contenido ilícito, engañoso, difamatorio o que infrinja derechos de terceros.</li>
              <li>Intentar vulnerar, sobrecargar o acceder sin permiso a la plataforma o a otras cuentas.</li>
            </ul>
          </section>
          <section>
            <h2>Suspensión y terminación</h2>
            <p>LearciNet podrá suspender o cancelar tu acceso, sin reembolso, si incumples estos Términos, en especial las reglas de uso aceptable, o si lo exige una autoridad. Cuando sea posible, te avisará antes y te dará oportunidad de corregir. Al terminar el servicio podrás solicitar una exportación de tus datos durante los <strong>30 días</strong> siguientes.</p>
          </section>
          <section>
            <h2>Propiedad intelectual</h2>
            <p>La aplicación, su código, diseño y marca LearciNet pertenecen a su titular. Tu contenido (campañas, listas, logotipos) sigue siendo tuyo; solo nos autorizas a usarlo para prestarte el servicio.</p>
          </section>
          <section>
            <h2>Limitación de responsabilidad</h2>
            <p>En la medida que la ley lo permita, LearciNet no responde por daños indirectos, pérdida de ganancias ni por fallas de terceros (Google, Stripe, proveedores de internet o de hospedaje). Su responsabilidad total frente a ti no excederá lo que hayas pagado en los <strong>3 meses</strong> anteriores al hecho que la origine.</p>
          </section>
          <section>
            <h2>Cambios a estos Términos</h2>
            <p>LearciNet podrá modificar estos Términos y publicará la versión vigente en learcinet.com. Los cambios relevantes se avisarán por correo con al menos <strong>15 días</strong> de anticipación. Si sigues usando el servicio después de esa fecha, los aceptas.</p>
          </section>
          <section>
            <h2>Ley aplicable y jurisdicción</h2>
            <p>Estos Términos se rigen por las leyes de los Estados Unidos Mexicanos. Para cualquier controversia las partes se someten a los tribunales competentes del Estado de México, sin perjuicio de tu derecho a acudir a la Procuraduría Federal del Consumidor (Profeco).</p>
          </section>
        </article>
      </main>
      <SiteFooter />
    </>
  );
}
