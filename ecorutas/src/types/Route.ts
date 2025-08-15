export interface Route {
  id: number;
  medioTransporte: string;
  origen: string;
  destino: string;
  distanciaKm: number;
  duracionMin: number;
  co2AhorradoKg: number;
  createdAt: string;
  geometry: {
    type: string;
    coordinates: [number, number][];
  };
}
