import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { ScrollArea } from "@/components/ui/scroll-area";

interface TermsModalProps {
  trigger: React.ReactNode;
}

const TermsModal = ({ trigger }: TermsModalProps) => {
  return (
    <Dialog>
      <DialogTrigger asChild>{trigger}</DialogTrigger>
      <DialogContent className="max-w-3xl max-h-[85vh]">
        <DialogHeader>
          <DialogTitle className="text-2xl font-bold">Términos y Condiciones</DialogTitle>
          <DialogDescription>
            Última actualización: {new Date().toLocaleDateString('es-CL')}
          </DialogDescription>
        </DialogHeader>
        <ScrollArea className="h-[60vh] pr-4">
          <div className="space-y-6 text-sm">
            <section>
              <h3 className="font-bold text-base mb-2">1. Aceptación de los Términos</h3>
              <p className="text-muted-foreground">
                Al acceder y utilizar los servicios de Córdova & Garay Abogadas, usted acepta estar sujeto a estos
                términos y condiciones de uso, todas las leyes y regulaciones aplicables, y acepta que es responsable
                del cumplimiento de las leyes locales aplicables.
              </p>
            </section>

            <section>
              <h3 className="font-bold text-base mb-2">2. Servicios Legales</h3>
              <p className="text-muted-foreground">
                Los servicios legales ofrecidos por Córdova & Garay Abogadas están sujetos a las leyes de la República
                de Chile. La relación abogado-cliente se establece mediante un contrato de prestación de servicios
                profesionales que detalla el alcance, honorarios y condiciones específicas de cada caso.
              </p>
            </section>

            <section>
              <h3 className="font-bold text-base mb-2">3. Confidencialidad</h3>
              <p className="text-muted-foreground">
                Toda información compartida con nuestro estudio jurídico está protegida por el secreto profesional
                establecido en el Código de Ética Profesional del Colegio de Abogados de Chile y las disposiciones
                legales aplicables. No divulgaremos información confidencial sin su consentimiento expreso, salvo
                cuando sea requerido por ley.
              </p>
            </section>

            <section>
              <h3 className="font-bold text-base mb-2">4. Honorarios y Pagos</h3>
              <p className="text-muted-foreground">
                Los honorarios profesionales serán establecidos de común acuerdo entre el cliente y el estudio,
                quedando expresados en el contrato de prestación de servicios. Los honorarios pueden ser fijos, por
                hora, o un porcentaje del resultado favorable, según la naturaleza del caso.
              </p>
            </section>

            <section>
              <h3 className="font-bold text-base mb-2">5. Responsabilidad Profesional</h3>
              <p className="text-muted-foreground">
                Córdova & Garay Abogadas se compromete a ejercer la profesión con diligencia, probidad y ética,
                conforme a lo establecido en la Ley N° 18.120 que regula la comparecencia en juicio y establece normas
                sobre el ejercicio de la profesión de abogado. No garantizamos resultados específicos, pero nos
                comprometemos a utilizar nuestros mejores esfuerzos profesionales.
              </p>
            </section>

            <section>
              <h3 className="font-bold text-base mb-2">6. Comunicaciones</h3>
              <p className="text-muted-foreground">
                Las comunicaciones entre el cliente y el estudio pueden realizarse por diversos medios (presencial,
                telefónico, correo electrónico, WhatsApp). Se recomienda que todas las instrucciones importantes sean
                confirmadas por escrito.
              </p>
            </section>

            <section>
              <h3 className="font-bold text-base mb-2">7. Terminación de Servicios</h3>
              <p className="text-muted-foreground">
                Tanto el cliente como el estudio pueden dar término a la relación profesional en cualquier momento,
                conforme a lo establecido en el contrato de servicios. El cliente será responsable del pago de
                servicios prestados hasta la fecha de terminación.
              </p>
            </section>

            <section>
              <h3 className="font-bold text-base mb-2">8. Uso del Sitio Web</h3>
              <p className="text-muted-foreground">
                Este sitio web tiene propósitos informativos. La información contenida no constituye asesoría legal
                específica ni establece una relación abogado-cliente. Para asesoría legal específica sobre su caso,
                debe contactar directamente con el estudio.
              </p>
            </section>

            <section>
              <h3 className="font-bold text-base mb-2">9. Propiedad Intelectual</h3>
              <p className="text-muted-foreground">
                Todo el contenido de este sitio web, incluyendo textos, gráficos, logos e imágenes, es propiedad de
                Córdova & Garay Abogadas y está protegido por las leyes de propiedad intelectual de Chile.
              </p>
            </section>

            <section>
              <h3 className="font-bold text-base mb-2">10. Modificaciones</h3>
              <p className="text-muted-foreground">
                Nos reservamos el derecho de modificar estos términos y condiciones en cualquier momento. Las
                modificaciones entrarán en vigencia al ser publicadas en este sitio web.
              </p>
            </section>

            <section>
              <h3 className="font-bold text-base mb-2">11. Ley Aplicable y Jurisdicción</h3>
              <p className="text-muted-foreground">
                Estos términos se rigen por las leyes de la República de Chile. Cualquier controversia será sometida a
                la jurisdicción de los tribunales ordinarios de justicia de Chile.
              </p>
            </section>

            <section>
              <h3 className="font-bold text-base mb-2">12. Contacto</h3>
              <p className="text-muted-foreground">
                Para cualquier consulta sobre estos términos y condiciones, puede contactarnos en:
                cordovagarayabogadas@gmail.com o al teléfono +56 9 6331 3959.
              </p>
            </section>
          </div>
        </ScrollArea>
      </DialogContent>
    </Dialog>
  );
};

export default TermsModal;
