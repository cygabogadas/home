import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { ScrollArea } from "@/components/ui/scroll-area";

interface PrivacyModalProps {
  trigger: React.ReactNode;
}

const PrivacyModal = ({ trigger }: PrivacyModalProps) => {
  return (
    <Dialog>
      <DialogTrigger asChild>{trigger}</DialogTrigger>
      <DialogContent className="max-w-3xl max-h-[85vh]">
        <DialogHeader>
          <DialogTitle className="text-2xl font-bold">Política de Privacidad</DialogTitle>
          <DialogDescription>
            Última actualización: {new Date().toLocaleDateString('es-CL')}
          </DialogDescription>
        </DialogHeader>
        <ScrollArea className="h-[60vh] pr-4">
          <div className="space-y-6 text-sm">
            <section>
              <h3 className="font-bold text-base mb-2">1. Marco Legal</h3>
              <p className="text-muted-foreground">
                Esta Política de Privacidad se rige por la Ley N° 19.628 sobre Protección de la Vida Privada de Chile
                y sus modificaciones. Córdova & Garay Abogadas se compromete a proteger y respetar su privacidad
                conforme a la legislación chilena vigente.
              </p>
            </section>

            <section>
              <h3 className="font-bold text-base mb-2">2. Responsable del Tratamiento de Datos</h3>
              <p className="text-muted-foreground">
                El responsable del tratamiento de sus datos personales es Córdova & Garay Abogadas, con domicilio en
                Chile. Para ejercer sus derechos o realizar consultas sobre el tratamiento de sus datos, puede
                contactarnos en: cordovagarayabogadas@gmail.com
              </p>
            </section>

            <section>
              <h3 className="font-bold text-base mb-2">3. Datos Personales que Recopilamos</h3>
              <p className="text-muted-foreground mb-2">
                Recopilamos y tratamos los siguientes tipos de datos personales:
              </p>
              <ul className="list-disc pl-6 space-y-1 text-muted-foreground">
                <li>Datos de identificación: nombre completo, RUT, fecha de nacimiento</li>
                <li>Datos de contacto: dirección, teléfono, correo electrónico</li>
                <li>Datos profesionales y laborales cuando sean relevantes para el servicio legal</li>
                <li>Información relacionada con el asunto legal específico</li>
                <li>Datos de navegación del sitio web (cookies, dirección IP)</li>
              </ul>
            </section>

            <section>
              <h3 className="font-bold text-base mb-2">4. Finalidad del Tratamiento de Datos</h3>
              <p className="text-muted-foreground mb-2">Sus datos personales serán utilizados para:</p>
              <ul className="list-disc pl-6 space-y-1 text-muted-foreground">
                <li>Prestación de servicios legales profesionales</li>
                <li>Cumplimiento de obligaciones legales y contractuales</li>
                <li>Comunicación relacionada con su caso o consulta</li>
                <li>Gestión administrativa y contable</li>
                <li>Mejora de nuestros servicios</li>
                <li>Cumplimiento de requerimientos judiciales o administrativos</li>
              </ul>
            </section>

            <section>
              <h3 className="font-bold text-base mb-2">5. Base Legal del Tratamiento</h3>
              <p className="text-muted-foreground">
                El tratamiento de sus datos personales se fundamenta en: (a) su consentimiento libre, informado y
                expreso; (b) la ejecución del contrato de servicios profesionales; (c) el cumplimiento de obligaciones
                legales aplicables a nuestra profesión; y (d) intereses legítimos en la prestación de servicios
                legales de calidad.
              </p>
            </section>

            <section>
              <h3 className="font-bold text-base mb-2">6. Conservación de Datos</h3>
              <p className="text-muted-foreground">
                Sus datos personales serán conservados durante el tiempo necesario para cumplir con las finalidades
                para las cuales fueron recopilados, y posteriormente durante los plazos legales de prescripción
                aplicables. Los datos relacionados con servicios legales se conservarán conforme a las obligaciones de
                archivo establecidas en la legislación chilena y las normas del Colegio de Abogados.
              </p>
            </section>

            <section>
              <h3 className="font-bold text-base mb-2">7. Compartir Información</h3>
              <p className="text-muted-foreground">
                Sus datos personales no serán compartidos con terceros, excepto: (a) cuando sea necesario para la
                prestación del servicio legal (tribunales, peritos, etc.); (b) cuando exista una obligación legal; (c)
                cuando usted haya dado su consentimiento expreso; (d) con proveedores de servicios que nos asistan en
                la prestación de servicios, siempre bajo estrictos acuerdos de confidencialidad.
              </p>
            </section>

            <section>
              <h3 className="font-bold text-base mb-2">8. Derechos del Titular de Datos</h3>
              <p className="text-muted-foreground mb-2">
                Conforme a la Ley N° 19.628, usted tiene derecho a:
              </p>
              <ul className="list-disc pl-6 space-y-1 text-muted-foreground">
                <li>Acceder a sus datos personales</li>
                <li>Solicitar la modificación de datos inexactos o incompletos</li>
                <li>Solicitar la eliminación de sus datos cuando corresponda</li>
                <li>Oponerse al tratamiento de sus datos en casos específicos</li>
                <li>Revocar su consentimiento cuando el tratamiento se base en él</li>
              </ul>
              <p className="text-muted-foreground mt-2">
                Para ejercer estos derechos, puede contactarnos en: cordovagarayabogadas@gmail.com
              </p>
            </section>

            <section>
              <h3 className="font-bold text-base mb-2">9. Seguridad de los Datos</h3>
              <p className="text-muted-foreground">
                Implementamos medidas de seguridad técnicas y organizativas apropiadas para proteger sus datos
                personales contra acceso no autorizado, pérdida, destrucción o alteración. Esto incluye protocolos de
                seguridad informática, control de acceso físico y digital, y capacitación del personal en protección de
                datos.
              </p>
            </section>

            <section>
              <h3 className="font-bold text-base mb-2">10. Cookies y Tecnologías Similares</h3>
              <p className="text-muted-foreground">
                Nuestro sitio web puede utilizar cookies y tecnologías similares para mejorar la experiencia del
                usuario. Puede configurar su navegador para rechazar cookies, aunque esto puede afectar la
                funcionalidad del sitio.
              </p>
            </section>

            <section>
              <h3 className="font-bold text-base mb-2">11. Transferencias Internacionales</h3>
              <p className="text-muted-foreground">
                Sus datos personales serán almacenados y procesados en Chile. En caso de ser necesaria una
                transferencia internacional de datos, nos aseguraremos de que existan garantías adecuadas de protección
                conforme a la legislación chilena.
              </p>
            </section>

            <section>
              <h3 className="font-bold text-base mb-2">12. Menores de Edad</h3>
              <p className="text-muted-foreground">
                Los servicios ofrecidos no están dirigidos a menores de 18 años. Si se requiere tratar datos de
                menores, se solicitará el consentimiento de sus padres o representantes legales conforme a la
                legislación chilena.
              </p>
            </section>

            <section>
              <h3 className="font-bold text-base mb-2">13. Modificaciones a esta Política</h3>
              <p className="text-muted-foreground">
                Nos reservamos el derecho de modificar esta Política de Privacidad. Las modificaciones serán publicadas
                en este sitio web y, cuando sea apropiado, le notificaremos por otros medios.
              </p>
            </section>

            <section>
              <h3 className="font-bold text-base mb-2">14. Reclamos</h3>
              <p className="text-muted-foreground">
                Si considera que sus derechos de protección de datos han sido vulnerados, puede presentar un reclamo
                ante el Consejo para la Transparencia de Chile o ejercer las acciones judiciales que la ley le otorga.
              </p>
            </section>

            <section>
              <h3 className="font-bold text-base mb-2">15. Contacto</h3>
              <p className="text-muted-foreground">
                Para cualquier consulta sobre esta Política de Privacidad o el tratamiento de sus datos personales,
                puede contactarnos en:
              </p>
              <p className="text-muted-foreground mt-2">
                Email: cordovagarayabogadas@gmail.com<br />
                Teléfono: +56 9 6331 3959
              </p>
            </section>
          </div>
        </ScrollArea>
      </DialogContent>
    </Dialog>
  );
};

export default PrivacyModal;
