import { Droplet, Mountain, ShieldAlert } from 'lucide-react';

const Education = () => (
  <article className="space-y-10">
    <header className="rounded-3xl bg-white/80 p-8 shadow-lg ring-1 ring-lagoon-200/60 backdrop-blur-sm dark:bg-slate-900/60 dark:ring-slate-800">
      <h1 className="text-3xl font-semibold text-lagoon-800 dark:text-lagoon-200">Educación y prevención</h1>
      <p className="mt-3 max-w-3xl text-base leading-7 text-slate-600 dark:text-slate-300">
        Comprender cómo se originan los desbordes de quebradas es el primer paso para reducir su impacto. Esta guía resume los factores
        clave y las acciones preventivas para cada fase de alerta.
      </p>
    </header>

    <section className="grid gap-6 md:grid-cols-3">
      {[{
        title: 'Dinámica de la cuenca',
        description: 'Los suelos saturados, las pendientes pronunciadas y la deforestación aceleran la escorrentía superficial.',
        icon: Mountain
      },
      {
        title: 'Eventos intensos de lluvia',
        description: 'Las lluvias convectivas cortas y muy intensas provocan crecidas súbitas en quebradas urbanas.',
        icon: Droplet
      },
      {
        title: 'Alertas tempranas',
        description: 'El monitoreo continuo permite activar protocolos antes de que el nivel del agua alcance puntos críticos.',
        icon: ShieldAlert
      }].map(({ title, description, icon: Icon }) => (
        <div
          key={title}
          className="rounded-3xl bg-gradient-to-br from-sand-100/90 via-white/80 to-lagoon-100/60 p-6 text-slate-800 shadow-lg ring-1 ring-lagoon-200/60 dark:from-slate-900/60 dark:via-slate-900/60 dark:to-slate-900/60 dark:text-slate-100 dark:ring-slate-800"
        >
          <Icon className="h-10 w-10 text-lagoon-600 dark:text-lagoon-300" />
          <h2 className="mt-4 text-xl font-semibold">{title}</h2>
          <p className="mt-2 text-sm leading-6 text-slate-600 dark:text-slate-300">{description}</p>
        </div>
      ))}
    </section>

    <section className="rounded-3xl bg-white/80 p-8 shadow-lg ring-1 ring-lagoon-200/60 backdrop-blur-sm dark:bg-slate-900/60 dark:ring-slate-800">
      <h2 className="text-2xl font-semibold text-slate-900 dark:text-slate-100">Acciones por nivel de riesgo</h2>
      <div className="mt-6 grid gap-6 md:grid-cols-3">
        {[{
          level: 'Riesgo bajo',
          actions: ['Mantener limpios canales y alcantarillas.', 'Verificar estado de techos y desagües.', 'Registrar datos de lluvia y caudal en bitácora comunitaria.']
        },
        {
          level: 'Riesgo medio',
          actions: ['Preparar kits de emergencia y rutas de evacuación.', 'Monitorear cada hora los puntos críticos identificados.', 'Coordinar simulacros con líderes barriales.']
        },
        {
          level: 'Riesgo alto',
          actions: ['Activar alerta comunitaria y sirenas.', 'Trasladar equipos y documentos importantes a zonas seguras.', 'Establecer turnos de vigilancia y comunicación por radio.']
        }].map(({ level, actions }) => (
          <div key={level} className="rounded-3xl border border-lagoon-200/70 bg-sand-50/70 p-6 text-slate-800 dark:border-slate-800 dark:bg-slate-800/60 dark:text-slate-200">
            <h3 className="text-lg font-semibold text-lagoon-700 dark:text-lagoon-200">{level}</h3>
            <ul className="mt-4 space-y-3 text-sm">
              {actions.map((action) => (
                <li key={action} className="flex gap-3">
                  <span className="mt-1 h-2 w-2 rounded-full bg-lagoon-500" aria-hidden />
                  {action}
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </section>

    <section className="rounded-3xl bg-gradient-to-r from-lagoon-900 via-lagoon-700 to-moss-700 p-8 text-lagoon-50 shadow-xl">
      <h2 className="text-2xl font-semibold">Capacitación comunitaria</h2>
      <p className="mt-3 max-w-2xl text-sm leading-6 text-lagoon-100/90">
        Promovemos talleres en campo y recursos digitales para enseñar a interpretar sensores, mapas de inundación y protocolos de evacuación.
        Las comunidades empoderadas reaccionan más rápido y reducen el impacto de los desastres.
      </p>
    </section>
  </article>
);

export default Education;
