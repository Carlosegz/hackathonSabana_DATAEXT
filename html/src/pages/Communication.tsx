import { AlertTriangle, Radio, Users } from 'lucide-react';

const Communication = () => (
  <article className="space-y-10">
    <header className="rounded-3xl bg-white/80 p-8 shadow-lg ring-1 ring-lagoon-200/60 backdrop-blur-sm dark:bg-slate-900/60 dark:ring-slate-800">
      <h1 className="text-3xl font-semibold text-lagoon-800 dark:text-lagoon-200">Comunicación de emergencia</h1>
      <p className="mt-3 max-w-3xl text-base leading-7 text-slate-600 dark:text-slate-300">
        Las radios comunitarias siguen siendo la herramienta más confiable para la alerta temprana en territorios con conectividad limitada.
        Integramos protocolos de comunicación que vinculan a líderes barriales, comités de gestión del riesgo y entidades oficiales.
      </p>
    </header>

    <section className="rounded-3xl bg-white/80 p-8 shadow-lg ring-1 ring-lagoon-200/60 backdrop-blur-sm dark:bg-slate-900/60 dark:ring-slate-800">
      <h2 className="text-2xl font-semibold text-slate-900 dark:text-slate-100">Cadena de comunicación</h2>
      <ol className="mt-6 grid gap-6 text-sm leading-6 text-slate-600 dark:text-slate-300 md:grid-cols-3">
        {[{
          title: '1. Detección',
          description: 'Sensores y monitoreo humano reportan caudales críticos y movimientos inusuales de lodo.'
        },
        {
          title: '2. Verificación',
          description: 'El centro de operaciones valida la información con datos de radar y reportes fotográficos.'
        },
        {
          title: '3. Difusión',
          description: 'Se activa la red de radio operadores, mensajes SMS masivos y sirenas en puntos estratégicos.'
        }].map(({ title, description }) => (
          <li key={title} className="rounded-3xl border border-lagoon-200/60 bg-sand-50/80 p-6 dark:border-slate-800 dark:bg-slate-800/60">
            <p className="text-sm font-semibold uppercase tracking-wide text-lagoon-700 dark:text-lagoon-200">{title}</p>
            <p className="mt-3 text-slate-600 dark:text-slate-300">{description}</p>
          </li>
        ))}
      </ol>
    </section>

    <section className="grid gap-6 md:grid-cols-3">
      {[{
        title: 'Redes de radio',
        description: 'Equipos VHF y HF conectan a los comités comunitarios con los centros de control. Se asignan frecuencias de respaldo y códigos breves.',
        icon: Radio
      },
      {
        title: 'Gestión comunitaria',
        description: 'Voluntarios formados coordinan evacuaciones, listas de familias y apoyo a personas mayores o con movilidad reducida.',
        icon: Users
      },
      {
        title: 'Protocolos de alerta',
        description: 'Se utilizan mensajes estandarizados, roles asignados y tiempos máximos de respuesta para cada fase de riesgo.',
        icon: AlertTriangle
      }].map(({ title, description, icon: Icon }) => (
        <div
          key={title}
          className="rounded-3xl bg-gradient-to-br from-lagoon-900 via-lagoon-700 to-moss-700 p-6 text-lagoon-50 shadow-xl"
        >
          <Icon className="h-10 w-10 text-lagoon-100" />
          <h2 className="mt-4 text-xl font-semibold">{title}</h2>
          <p className="mt-2 text-sm leading-6 text-lagoon-100/80">{description}</p>
        </div>
      ))}
    </section>
  </article>
);

export default Communication;
