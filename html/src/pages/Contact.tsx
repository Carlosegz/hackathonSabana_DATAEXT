import { Mail, MapPin, Phone } from 'lucide-react';

const Contact = () => (
  <article id="contacto" className="space-y-10">
    <header className="rounded-3xl bg-white/80 p-8 shadow-lg ring-1 ring-lagoon-200/60 backdrop-blur-sm dark:bg-slate-900/60 dark:ring-slate-800">
      <h1 className="text-3xl font-semibold text-lagoon-800 dark:text-lagoon-200">Contacto e información institucional</h1>
      <p className="mt-3 max-w-3xl text-base leading-7 text-slate-600 dark:text-slate-300">
        Nuestro equipo coordina estrategias de adaptación climática, respuesta a emergencias y fortalecimiento comunitario en zonas de quebradas
        vulnerables. Contáctanos para alianzas, capacitación o implementación de la plataforma Guardian Quebrada.
      </p>
    </header>

    <section className="grid gap-6 md:grid-cols-3">
      {[{
        title: 'Centro de operaciones',
        detail: 'Carrera 45 # 12-34, Medellín, Colombia',
        icon: MapPin
      },
      {
        title: 'Coordinación de emergencias',
        detail: '+57 (4) 123 4567 ext. 204',
        icon: Phone
      },
      {
        title: 'Correo institucional',
        detail: 'contacto@guardianquebrada.org',
        icon: Mail
      }].map(({ title, detail, icon: Icon }) => (
        <div
          key={title}
          className="rounded-3xl bg-gradient-to-br from-lagoon-900 via-lagoon-700 to-moss-700 p-6 text-lagoon-50 shadow-xl"
        >
          <Icon className="h-10 w-10 text-lagoon-100" />
          <h2 className="mt-4 text-xl font-semibold">{title}</h2>
          <p className="mt-2 text-sm leading-6 text-lagoon-100/80">{detail}</p>
        </div>
      ))}
    </section>

    <section className="rounded-3xl bg-white/80 p-8 shadow-lg ring-1 ring-lagoon-200/60 backdrop-blur-sm dark:bg-slate-900/60 dark:ring-slate-800">
      <h2 className="text-2xl font-semibold text-slate-900 dark:text-slate-100">Participa en la red</h2>
      <p className="mt-3 text-sm leading-6 text-slate-600 dark:text-slate-300">
        Organizamos mesas técnicas, capacitaciones para radio operadores y jornadas de mantenimiento de quebradas. Escríbenos para recibir
        invitaciones y material educativo.
      </p>
      <div className="mt-6 grid gap-4 sm:grid-cols-2">
        <div className="rounded-2xl border border-lagoon-200/70 bg-sand-50/80 p-4 text-sm text-slate-700 dark:border-slate-800 dark:bg-slate-800/60 dark:text-slate-200">
          <p className="font-semibold text-lagoon-700 dark:text-lagoon-200">Alianzas institucionales</p>
          <p className="mt-2">Gobernaciones, alcaldías y empresas de servicios públicos.</p>
        </div>
        <div className="rounded-2xl border border-lagoon-200/70 bg-sand-50/80 p-4 text-sm text-slate-700 dark:border-slate-800 dark:bg-slate-800/60 dark:text-slate-200">
          <p className="font-semibold text-lagoon-700 dark:text-lagoon-200">Red comunitaria</p>
          <p className="mt-2">Juntas de acción comunal, líderes barriales y organizaciones de voluntariado.</p>
        </div>
      </div>
    </section>
  </article>
);

export default Contact;
