// components/contact/ContactForm.tsx
const ContactForm = () => {
  return (
    <form className="space-y-5">
      <div className="grid gap-4 md:grid-cols-2">
        <div>
          <label className="mb-1 block text-xs uppercase tracking-[0.2em] text-[var(--color-gray-text)]">
            Nombre
          </label>
          <input
            className="w-full rounded-md border border-border-dark bg-transparent px-3 py-2 text-sm text-font-light outline-none focus:border-gold-500"
            type="text"
            name="name"
          />
        </div>

        <div>
          <label className="mb-1 block text-xs uppercase tracking-[0.2em] text-[var(--color-gray-text)]">
            Email
          </label>
          <input
            className="w-full rounded-md border border-border-dark bg-transparent px-3 py-2 text-sm text-font-light outline-none focus:border-gold-500"
            type="email"
            name="email"
          />
        </div>
      </div>

      <div>
        <label className="mb-1 block text-xs uppercase tracking-[0.2em] text-[var(--color-gray-text)]">
          Tema de consulta
        </label>
        <input
          className="w-full rounded-md border border-border-dark bg-transparent px-3 py-2 text-sm text-font-light outline-none focus:border-gold-500"
          type="text"
          name="subject"
        />
      </div>

      <div>
        <label className="mb-1 block text-xs uppercase tracking-[0.2em] text-[var(--color-gray-text)]">
          Mensaje
        </label>
        <textarea
          className="w-full rounded-md border border-border-dark bg-transparent px-3 py-2 text-sm text-font-light outline-none focus:border-gold-500"
          rows={5}
          name="message"
          placeholder="Escribí aquí tu mensaje"
        />
      </div>

      <button
        type="submit"
        className="mt-2 inline-flex cursor-pointer items-center justify-center rounded-full border border-gold-500 bg-gold-500 px-8 py-2.5 text-xs font-semibold uppercase tracking-[0.25em] text-background transition-colors hover:bg-transparent hover:text-[var(--color-gold-text)]"
      >
        Enviar consulta
      </button>
    </form>
  );
};

export default ContactForm;
