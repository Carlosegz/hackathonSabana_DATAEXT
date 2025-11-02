import axios from 'axios';

export type PredictionResponse = {
  tipo_de_riesgo: string;
  probabilidad: number;
  recomendaciones?: string[];
  generado_en?: string;
};

export const DEFAULT_COORDINATES = {
  lat: 4.968338591421804,
  lng: -73.89965716797657,
} as const;

type Coordinates = {
  lat: number;
  lng: number;
};

export const fetchPrediction = async (
  coordinates: Coordinates = DEFAULT_COORDINATES,
): Promise<PredictionResponse> => {
  const params = new URLSearchParams({
    latitude: coordinates.lat.toString(),
    longitude: coordinates.lng.toString(),
  });
  const { data } = await axios.get<PredictionResponse>(
    '/api/prediction',
    { params },
  );
  return data;
};
