import { Database, Radar, Satellite, ServerCog } from 'lucide-react';

const Technology = () => (
  <article className="space-y-10">
    <header className="rounded-3xl bg-white/80 p-8 shadow-lg ring-1 ring-lagoon-200/60 backdrop-blur-sm dark:bg-slate-900/60 dark:ring-slate-800">
      <h1 className="text-3xl font-semibold text-lagoon-800 dark:text-lagoon-200">Tecnología y monitoreo</h1>
      <p className="mt-3 max-w-3xl text-base leading-7 text-slate-600 dark:text-slate-300">
        Nuestra plataforma integra sensores de caudal, estaciones meteorológicas, imágenes satelitales y reportes comunitarios en un
        ecosistema digital unificado para anticipar desbordes de quebradas.
      </p>
    </header>

    <section className="grid gap-6 md:grid-cols-2">
      {[{
        title: 'Sensores IoT y estaciones meteorológicas',
        description: 'Equipos ultrasónicos y pluviométricos envían datos cada 5 minutos mediante redes NB-IoT y radio VHF.',
        icon: Radar
      },
      {
        title: 'Observación satelital y radar meteorológico',
        description: 'Ingestamos imágenes Sentinel-1 y radares doppler regionales para detectar anomalías de nubosidad y humedad de suelos.',
        icon: Satellite
      },
      {
        title: 'Plataforma de datos y modelos predictivos',
        description: 'Utilizamos pipelines en la nube con almacenamiento en lagos de datos y modelos de machine learning entrenados con 15 años de registros.',
        icon: Database
      },
      {
        title: 'API de monitoreo en tiempo real',
        description: 'Los equipos de respuesta acceden al estado de sensores, pronósticos y alertas mediante servicios REST y WebSocket.',
        icon: ServerCog
      }].map(({ title, description, icon: Icon }) => (
        <div
          key={title}
          className="flex flex-col gap-4 rounded-3xl bg-gradient-to-br from-white/80 via-sand-50/70 to-lagoon-100/60 p-6 text-slate-800 shadow-lg ring-1 ring-lagoon-200/60 dark:from-slate-900/60 dark:via-slate-900/60 dark:to-slate-900/60 dark:text-slate-100 dark:ring-slate-800"
        >
          <span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-lagoon-100 text-lagoon-700 dark:bg-lagoon-900/60 dark:text-lagoon-200">
            <Icon className="h-6 w-6" />
          </span>
          <div>
            <h2 className="text-xl font-semibold">{title}</h2>
            <p className="mt-2 text-sm leading-6 text-slate-600 dark:text-slate-300">{description}</p>
          </div>
        </div>
      ))}
    </section>

    <section className="rounded-3xl bg-white/80 p-8 shadow-lg ring-1 ring-lagoon-200/60 backdrop-blur-sm dark:bg-slate-900/60 dark:ring-slate-800">
      <h2 className="text-2xl font-semibold text-slate-900 dark:text-slate-100">Arquitectura de la solución</h2>
      <ul className="mt-6 space-y-4 text-sm leading-6 text-slate-600 dark:text-slate-300">
        <li className="rounded-2xl bg-sand-50/80 p-4 dark:bg-slate-800/60">
          <span className="font-semibold text-lagoon-700 dark:text-lagoon-200">Capa de adquisición:</span> sensores de nivel y lluvia envían datos mediante gateways solares.
        </li>
        <li className="rounded-2xl bg-sand-50/80 p-4 dark:bg-slate-800/60">
          <span className="font-semibold text-lagoon-700 dark:text-lagoon-200">Capa de procesamiento:</span> pipelines ETL normalizan, limpian y fusionan datos geoespaciales y series temporales.
        </li>
        <li className="rounded-2xl bg-sand-50/80 p-4 dark:bg-slate-800/60">
          <span className="font-semibold text-lagoon-700 dark:text-lagoon-200">Capa de analítica:</span> modelos predictivos combinan pronósticos meteorológicos y análisis de cuencas para generar alertas.
        </li>
        <li className="rounded-2xl bg-sand-50/80 p-4 dark:bg-slate-800/60">
          <span className="font-semibold text-lagoon-700 dark:text-lagoon-200">Capa de experiencia:</span> dashboard web, app móvil y radio comunitaria con mensajes automatizados.
        </li>
      </ul>
    </section>
  </article>
);

export default Technology;
