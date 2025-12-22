// components/contact/ContactUs.tsx
import ContactForm from "./ContactForm";

const ContactUs = () => {
  return (
    <section id="contact" className="w-full py-20 px-4 md:px-20">
      {/* Header similar a ARTISTAS */}
      <div className="mb-12 flex items-end gap-4 border-b border-border-dark pb-4">
        <h2 className="text-3xl md:text-4xl font-serif text-font-light tracking-wide">CONTACTO</h2>
      </div>

      {/* Card grande que ocupa el ancho disponible */}
      <div className="flex w-full flex-col gap-10 rounded-[32px] border border-border-dark bg-background/80 p-6 sm:p-10 md:flex-row md:gap-16">
        {/* Columna izquierda: texto e info */}
        <div className="flex-1 space-y-6 flex justify-center flex-col">
          <p className="max-w-xl text-sm md:text-base text-[var(--color-gray-text)] ">
            Contáctanos y contanos tu idea para recibir una propuesta personalizada. Todos los turnos son con
            reserva previa.
          </p>

          <div className="space-y-2 text-sm text-[var(--color-gray-text)]">
            <p>
              <span className="font-semibold text-[var(--color-gold-text)]">Estudio:</span> Mendoza, AR
            </p>
            <p>
              <span className="font-semibold text-[var(--color-gold-text)]">WhatsApp:</span> +54 9 261 000
              0000
            </p>
            <p>
              <span className="font-semibold text-[var(--color-gold-text)]">Email:</span>{" "}
              contacto@eternalmemories.studio
            </p>
          </div>
        </div>

        {/* Columna derecha: formulario */}
        <div className="flex-1 w-full">
          <ContactForm />
        </div>
      </div>
    </section>
  );
};

export default ContactUs;
