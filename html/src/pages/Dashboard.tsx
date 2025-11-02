import "leaflet/dist/leaflet.css";
import { fetchPrediction, type PredictionResponse, DEFAULT_COORDINATES } from '../services/api';
import { probabilityToRisk, riskAdvisories, type RiskLevel } from '../utils/risk';
import { useEffect, useMemo, useRef, useState } from "react";
import {
	Activity,
	CloudRain,
	Leaf,
	Loader2,
	MapPin,
	Radio,
	Satellite,
	Waves
} from 'lucide-react';
import { Bar } from "react-chartjs-2";
import {
	Chart as ChartJS,
	CategoryScale,
	LinearScale,
	PointElement,
	LineElement,
	BarElement,
	Tooltip,
	Legend,
} from "chart.js";
import RiskIndicator from '../components/RiskIndicator';
import ProbabilityGauge from '../components/ProbabilityGauge';

const metricCards = [
	{
		title: 'Sensores activos',
		value: '2',
		delta: '+1 monitoreos',
		icon: Satellite,
		description: 'Estaciones hidrométricas y pluviométricas conectadas a la red regional.'
	},
	{
		title: 'Precipitación semanal',
		value: '312 mm',
		delta: '+12% vs. promedio',
		icon: CloudRain,
		description: 'Datos agregados de radar meteorológico y observaciones satelitales.'
	},
	{
		title: 'Alertas comunitarias',
		value: '18 activas',
		delta: 'Cobertura 12 barrios',
		icon: Radio,
		description: 'Red de radio operadores voluntarios en zonas críticas de quebradas.'
	}
];

type LogisticResult = {
	feature: string;
	coefficient: number;
	odds_ratio: number;
};

type PrecipitationSummary = {
	precipitationWeek: number;
	changePercentage: number;
};

type Coordinate = {
	lat: number;
	lng: number;
};

const DEFAULT_LOCATION: Coordinate = DEFAULT_COORDINATES;

const isBrowser = typeof window !== "undefined";
type LeafletModule = typeof import("leaflet");

const Dashboard = () => {
	const [prediction, setPrediction] = useState<PredictionResponse | null>(null);
	const [loading, setLoading] = useState(false);
	const [error, setError] = useState<string | null>(null);
	const [lastUpdated, setLastUpdated] = useState<Date | null>(null);
	const [logisticResults, setLogisticResults] = useState<LogisticResult[]>([]);
	const [precipitationSummary, setPrecipitationSummary] = useState<PrecipitationSummary | null>(null);
	const [precipitationLoading, setPrecipitationLoading] = useState(true);
	const [selectedLocation, setSelectedLocation] = useState<Coordinate>(DEFAULT_LOCATION);
	const [leafletLib, setLeafletLib] = useState<LeafletModule | null>(null);
	const [mapReady, setMapReady] = useState(false);
	const mapContainerRef = useRef<HTMLDivElement | null>(null);
	const mapRef = useRef<LeafletMap | null>(null);
	const markerRef = useRef<LeafletMarker | null>(null);
	const chartRegisteredRef = useRef(false);

	if (isBrowser && !chartRegisteredRef.current) {
		ChartJS.register(CategoryScale, LinearScale, PointElement, LineElement, BarElement, Tooltip, Legend);
		chartRegisteredRef.current = true;
	}

	const handlePrediction = async () => {
		try {
			setLoading(true);
			setError(null);
			const data = await fetchPrediction(selectedLocation);
			setPrediction(data);
			setLastUpdated(data.generado_en ? new Date(data.generado_en) : new Date());
		} catch (err) {
			console.error(err);
			setError('No fue posible conectar con el servicio de pronóstico. Intenta nuevamente en unos minutos.');
		} finally {
			setLoading(false);
		}
	};

	const riskLevel: RiskLevel = prediction ? probabilityToRisk(prediction.probabilidad) : 'Bajo';

	const advisories = prediction?.recomendaciones ?? riskAdvisories[riskLevel];

	useEffect(() => {
		fetch("/api/logistic-results")
			.then((response) => response.json())
			.then((data) => setLogisticResults(data.coefficients ?? []))
			.catch((error) => console.error("Error loading logistic results", error));
	}, []);

	useEffect(() => {
		setPrecipitationLoading(true);
		const controller = new AbortController();
		fetch(
			`/api/two-weeks-precipitation?latitude=${selectedLocation.lat}&longitude=${selectedLocation.lng}`,
			{ signal: controller.signal },
		)
			.then((response) => response.json())
			.then((data) =>
				setPrecipitationSummary({
					precipitationWeek: data["precipitation-week"] ?? 0,
					changePercentage: data["change-percentage"] ?? 0,
				}),
			)
			.catch((error) => {
				if (error.name !== "AbortError") {
					console.error("Error loading precipitation summary", error);
				}
			})
			.finally(() => setPrecipitationLoading(false));
		return () => controller.abort();
	}, [selectedLocation]);

	useEffect(() => {
		if (!isBrowser) {
			return;
		}
		let mounted = true;
		void import("leaflet")
			.then((module) => {
				if (mounted) {
					setLeafletLib(module);
				}
			})
			.catch((error) => console.error("Error loading map dependencies", error));
		return () => {
			mounted = false;
		};
	}, []);

	useEffect(() => {
		if (!leafletLib || !mapContainerRef.current || mapRef.current) {
			return;
		}
		const initialPosition: LatLngExpression = [selectedLocation.lat, selectedLocation.lng];
		const mapInstance = leafletLib
			.map(mapContainerRef.current, {
				zoomControl: true,
				attributionControl: true,
			})
			.setView(initialPosition, 12);

		leafletLib
			.tileLayer("https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png", {
				attribution: "&copy; OpenStreetMap contributors",
			})
			.addTo(mapInstance);

		const markerIcon: DivIcon = leafletLib.divIcon({
			className: "guardian-marker",
			html: '<span style="display:block;width:18px;height:18px;border-radius:9999px;background:#0f766e;border:2px solid white;box-shadow:0 0 8px rgba(15,118,110,0.6);"></span>',
			iconSize: [24, 24],
			iconAnchor: [12, 12],
		});

		const marker = leafletLib.marker(initialPosition, { icon: markerIcon }).addTo(mapInstance);

		const handleClick = (event: LeafletMouseEvent) => {
			setSelectedLocation({ lat: event.latlng.lat, lng: event.latlng.lng });
		};

		mapInstance.on("click", handleClick);

		mapRef.current = mapInstance;
		markerRef.current = marker;
		setMapReady(true);

		return () => {
			mapInstance.off("click", handleClick);
			mapInstance.remove();
			mapRef.current = null;
			markerRef.current = null;
		};
	}, [leafletLib]);

	useEffect(() => {
		if (!leafletLib || !mapRef.current || !markerRef.current) {
			return;
		}
		const nextPosition: LatLngExpression = [selectedLocation.lat, selectedLocation.lng];
		markerRef.current.setLatLng(nextPosition);
		mapRef.current.panTo(nextPosition);
	}, [selectedLocation, leafletLib]);

	const describeImpact = (item: LogisticResult) => {
		if (item.coefficient > 0) {
			return "Incrementos en la variable elevan la probabilidad de inundación proyectada.";
		}
		if (item.coefficient < 0) {
			return "Incrementos en la variable reducen la probabilidad de inundación proyectada.";
		}
		return "La variable no altera de forma apreciable la probabilidad proyectada.";
	};

	const chartConfig = useMemo(() => {
		if (!logisticResults.length) {
			return null;
		}
		return {
			data: {
				labels: logisticResults.map((item) => item.feature),
				datasets: [
					{
						type: "bar" as const,
						label: "Coeficiente",
						data: logisticResults.map((item) => item.coefficient),
						backgroundColor: logisticResults.map((item) =>
							item.coefficient >= 0 ? "rgba(34,197,94,0.7)" : "rgba(239,68,68,0.7)"
						),
					},
					{
						type: "line" as const,
						label: "Razón de Momios",
						yAxisID: "odds",
						data: logisticResults.map((item) => item.odds_ratio),
						borderColor: "rgba(59,130,246,1)",
						backgroundColor: "rgba(59,130,246,0.2)",
						tension: 0.3,
						fill: false,
					},
				],
			},
			options: {
				responsive: true,
				interaction: { mode: "index" as const, intersect: false },
				scales: {
					x: { ticks: { color: "#1f2937", maxRotation: 45, minRotation: 45 } },
					y: {
						title: { display: true, text: "Coeficiente" },
						grid: { drawBorder: false },
					},
					odds: {
						position: "right" as const,
						title: { display: true, text: "Razón de momios" },
						grid: { drawOnChartArea: false },
					},
				},
				plugins: {
					legend: { position: "top" as const },
					tooltip: {
						callbacks: {
							label: (context) => `${context.dataset.label}: ${context.parsed.y}`,
						},
					},
				},
			},
		};
	}, [logisticResults]);

	return (
		<section className="space-y-10">
			<div className="grid gap-8 rounded-4xl bg-river-gradient p-8 text-slate-900 shadow-xl dark:text-slate-100 sm:p-10 md:grid-cols-[1.1fr_0.9fr]">
				<div className="space-y-6">
					<span className="inline-flex items-center gap-2 rounded-full bg-white/70 px-3 py-1 text-xs font-semibold uppercase tracking-wider text-lagoon-700 shadow-sm dark:bg-slate-900/70 dark:text-lagoon-200">
						Tecnología + Naturaleza
					</span>
					<h1 className="text-3xl font-bold leading-tight tracking-tight text-lagoon-900 dark:text-lagoon-50 sm:text-4xl">
						Monitoreo predictivo de desbordes en quebradas con datos integrados en tiempo real.
					</h1>
					<p className="text-base leading-7 text-slate-700 dark:text-slate-200">
						KUAIRA combina inteligencia climática, sensores hidrométricos y comunicación comunitaria para anticipar riesgos y activar respuestas tempranas.
					</p>
					<div className="flex flex-wrap gap-3">
						<button
							type="button"
							onClick={() => {
								void handlePrediction();
							}}
							disabled={loading}
							className="inline-flex items-center gap-3 rounded-full bg-lagoon-700 px-6 py-3 text-sm font-semibold text-white shadow-lg transition hover:bg-lagoon-600 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-lagoon-500 disabled:cursor-not-allowed disabled:opacity-70 dark:bg-lagoon-500 dark:hover:bg-lagoon-400"
						>
							{loading ? <Loader2 className="h-4 w-4 animate-spin" /> : <Waves className="h-4 w-4" />} Solicitar predicción
						</button>
						<a
							href="#contacto"
							className="inline-flex items-center gap-3 rounded-full border border-lagoon-600/60 bg-white/80 px-6 py-3 text-sm font-semibold text-lagoon-800 shadow-md transition hover:bg-lagoon-100 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-lagoon-500 dark:border-lagoon-300/60 dark:bg-slate-950/60 dark:text-lagoon-100 dark:hover:bg-slate-900"
						>
							<Leaf className="h-4 w-4" /> Vincular red comunitaria
						</a>
					</div>
					<div className="flex flex-wrap items-center gap-4 text-sm text-lagoon-800/80 dark:text-lagoon-100/80">
						<span className="inline-flex items-center gap-2">
							<Activity className="h-4 w-4" /> Modelos meteorológicos regionales
						</span>
						<span className="inline-flex items-center gap-2">
							<Satellite className="h-4 w-4" /> Observación satelital y sensores IoT
						</span>
						<span className="inline-flex items-center gap-2">
							<MapPin className="h-4 w-4" /> 12 cuencas priorizadas
						</span>
					</div>
				</div>
				<div className="space-y-6">
					<RiskIndicator riskType={prediction?.tipo_de_riesgo} probability={prediction?.probabilidad} />
					<ProbabilityGauge probability={prediction?.probabilidad ?? null} />
				</div>
			</div>

			<div className="grid gap-6 md:grid-cols-[minmax(0,0.55fr)_minmax(0,0.45fr)]">
				<div className="space-y-6">
					{metricCards.map(({ title, value, delta, icon: Icon, description }) => {
						const isPrecipitationCard = title === "Precipitación semanal";
						const precipitationValue = precipitationSummary?.precipitationWeek ?? 0;
						const precipitationDelta = precipitationSummary?.changePercentage ?? 0;
						return (
							<article
								key={title}
								className="rounded-3xl bg-white/80 p-6 shadow-lg ring-1 ring-lagoon-200/60 backdrop-blur-sm transition hover:-translate-y-1 hover:shadow-xl dark:bg-slate-900/60 dark:ring-slate-800"
							>
								<div className="flex items-center justify-between">
									<h2 className="text-sm font-semibold uppercase tracking-wide text-slate-500 dark:text-slate-300">{title}</h2>
									<span className="flex h-10 w-10 items-center justify-center rounded-2xl bg-lagoon-100 text-lagoon-700 dark:bg-lagoon-900/60 dark:text-lagoon-200">
										<Icon className="h-5 w-5" />
									</span>
								</div>
								<p className="mt-4 text-3xl font-bold text-slate-900 dark:text-slate-100">
									{isPrecipitationCard
										? precipitationLoading
											? "Actualizando..."
											: `${precipitationValue.toFixed(0)} mm`
										: value}
								</p>
								<p className="text-xs font-semibold uppercase tracking-wide text-lagoon-600 dark:text-lagoon-200">
									{isPrecipitationCard
										? precipitationLoading
											? "Calculando variación"
											: `${precipitationDelta >= 0 ? "+" : ""}${precipitationDelta.toFixed(1)}% vs. semana previa`
										: delta}
								</p>
								<p className="mt-3 text-sm leading-6 text-slate-600 dark:text-slate-300">{description}</p>
							</article>
						);
					})}
				</div>
				<aside className="rounded-3xl bg-white/80 p-6 shadow-lg ring-1 ring-lagoon-200/60 backdrop-blur-sm dark:bg-slate-900/60 dark:ring-slate-800">
					<h2 className="text-lg font-semibold text-slate-900 dark:text-slate-100">Mapa de selección</h2>
					<p className="mt-2 text-sm text-slate-600 dark:text-slate-300">
						Haz clic en el mapa para actualizar la ubicación de análisis y recalcular los indicadores.
					</p>
					<div className="relative mt-4 h-72 w-full overflow-hidden rounded-2xl border border-lagoon-200/60 dark:border-slate-700">
						<div ref={mapContainerRef} className="h-full w-full" />
						{!mapReady && (
							<div className="absolute inset-0 flex items-center justify-center bg-white/85 text-sm text-slate-500 dark:bg-slate-900/80 dark:text-slate-300">
								Cargando mapa interactivo...
							</div>
						)}
					</div>
					<dl className="mt-4 grid grid-cols-2 gap-2 text-xs text-slate-600 dark:text-slate-300">
						<div>
							<dt className="font-semibold uppercase tracking-wide">Latitud</dt>
							<dd>{selectedLocation.lat.toFixed(4)}</dd>
						</div>
						<div>
							<dt className="font-semibold uppercase tracking-wide">Longitud</dt>
							<dd>{selectedLocation.lng.toFixed(4)}</dd>
						</div>
					</dl>
				</aside>
			</div>

			<div className="grid gap-8 md:grid-cols-[1.1fr_0.9fr]">
				<article className="rounded-3xl bg-white/70 p-8 shadow-lg ring-1 ring-lagoon-200/60 backdrop-blur-sm dark:bg-slate-900/60 dark:ring-slate-800">
					<h2 className="text-xl font-semibold text-slate-900 dark:text-slate-100">Acciones recomendadas</h2>
					<p className="mt-2 text-sm text-slate-500">
						Estas acciones provienen de los protocolos regionales de gestión de riesgo y se ajustan dinámicamente al nivel de amenaza.
					</p>
					<ul className="mt-6 space-y-4">
						{advisories.map((item: string) => (
							<li key={item} className="flex gap-3 rounded-2xl bg-sand-50/60 p-4 text-sm text-slate-700 dark:bg-slate-800/60 dark:text-slate-200">
								<span className="mt-1 h-3 w-3 rounded-full bg-lagoon-500" aria-hidden />
								{item}
							</li>
						))}
					</ul>
				</article>

				<article className="rounded-3xl bg-gradient-to-br from-white/80 via-sand-50/80 to-lagoon-100/70 p-8 text-slate-900 shadow-lg ring-1 ring-lagoon-200/60 dark:from-slate-900/60 dark:via-slate-900/60 dark:to-slate-900/60 dark:text-slate-100 dark:ring-slate-800">
					<h2 className="text-xl font-semibold">Capas de monitoreo</h2>
					<p className="mt-2 text-sm text-slate-700 dark:text-slate-300">
						Integración de datos pluviométricos, caudales en vivo y reportes comunitarios para priorizar acciones en terreno.
					</p>
					<dl className="mt-6 space-y-4 text-sm">
						<div className="flex items-start justify-between gap-3 rounded-2xl bg-white/60 p-4 dark:bg-slate-800/60">
							<dt className="font-semibold text-slate-600 dark:text-slate-200">Sensores hidrométricos</dt>
							<dd className="text-right text-slate-500 dark:text-slate-300">Actualización cada 5 minutos</dd>
						</div>
						<div className="flex items-start justify-between gap-3 rounded-2xl bg-white/60 p-4 dark:bg-slate-800/60">
							<dt className="font-semibold text-slate-600 dark:text-slate-200">Modelo meteorológico WRM</dt>
							<dd className="text-right text-slate-500 dark:text-slate-300">Horizonte de 30 días</dd>
						</div>
						<div className="flex items-start justify-between gap-3 rounded-2xl bg-white/60 p-4 dark:bg-slate-800/60">
							<dt className="font-semibold text-slate-600 dark:text-slate-200">Alertas comunitarias</dt>
							<dd className="text-right text-slate-500 dark:text-slate-300">Red de radio operadores</dd>
						</div>
					</dl>
				</article>
			</div>

			<section className="rounded-xl border border-slate-200 bg-white p-6 shadow-sm">
				<h2 className="text-lg font-semibold text-slate-700">Resultados del modelo de regresión logística</h2>
				<p className="mt-2 text-sm text-slate-500">
					Los coeficientes positivos incrementan la probabilidad de alerta, mientras que los negativos la disminuyen.
				</p>
				{chartConfig ? (
					<>
						<Bar data={chartConfig.data} options={chartConfig.options} />
						<div className="mt-4 space-y-3">
							{logisticResults.map((item) => (
								<article key={item.feature} className="rounded-lg bg-slate-50 p-3">
									<header className="flex items-center justify-between text-sm font-medium text-slate-700">
										<span>{item.feature}</span>
										<span className="text-xs font-semibold text-slate-500">OR: {item.odds_ratio.toFixed(2)}</span>
									</header>
									<p className="mt-1 text-xs text-slate-500">{describeImpact(item)}</p>
								</article>
							))}
						</div>
					</>
				) : (
					<div className="mt-6 rounded-lg border border-dashed border-slate-300 p-6 text-sm text-slate-400">
						Cargando resultados del modelo...
					</div>
				)}
			</section>

			{error && (
				<div className="rounded-3xl border border-rose-200 bg-rose-50/80 p-5 text-sm text-rose-700 dark:border-rose-500/40 dark:bg-rose-500/10 dark:text-rose-200">
					{error}
				</div>
			)}

			{lastUpdated && (
				<p className="text-xs text-slate-500 dark:text-slate-400">
					Última actualización: {lastUpdated.toLocaleString('es-CO', { dateStyle: 'medium', timeStyle: 'short' })}
				</p>
			)}
		</section>
	);
};

export default Dashboard;
