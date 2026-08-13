import { http } from "./http";

export type EstadoAlquiler =
  | "RESERVED"
  | "ACTIVE"
  | "CLOSED"
  | "CANCELLED";

export type Alquiler = {
  id: number;
  vehiculo: number;
  nombre_cliente: string;
  total: string;
  estado: EstadoAlquiler;
  creado_en: string;
};

export type AlquilerCreate = {
  vehiculo: number;
  nombre_cliente: string;
  total: string | number;
  estado: EstadoAlquiler;
};

export async function listAlquileresApi(): Promise<Alquiler[]> {
  const { data } = await http.get<Alquiler[]>("/api/alquileres/");
  return data;
}

export async function createAlquilerApi(
  payload: AlquilerCreate
): Promise<Alquiler> {
  const { data } = await http.post<Alquiler>(
    "/api/alquileres/",
    payload
  );

  return data;
}

export async function updateAlquilerApi(
  id: number,
  payload: Partial<AlquilerCreate>
): Promise<Alquiler> {
  const { data } = await http.put<Alquiler>(
    `/api/alquileres/${id}/`,
    payload
  );

  return data;
}

export async function deleteAlquilerApi(
  id: number
): Promise<void> {
  await http.delete(`/api/alquileres/${id}/`);
}