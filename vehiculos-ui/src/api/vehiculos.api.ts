import { http } from "./http";

export type Vehiculo = {
  id: number;
  placa: string;
  marca: string;
  tarifa_diaria: string;
  disponible: boolean;
};

export type VehiculoCreate = {
  placa: string;
  marca: string;
  tarifa_diaria: string | number;
  disponible?: boolean;
};

export async function listVehiculosPublicApi(): Promise<Vehiculo[]> {
  const { data } = await http.get<Vehiculo[]>("/api/vehiculos/");
  return data;
}

export async function listVehiculosAdminApi(): Promise<Vehiculo[]> {
  const { data } = await http.get<Vehiculo[]>("/api/vehiculos/");
  return data;
}

export async function createVehiculoApi(
  payload: VehiculoCreate
): Promise<Vehiculo> {
  const { data } = await http.post<Vehiculo>(
    "/api/vehiculos/",
    payload
  );

  return data;
}

export async function updateVehiculoApi(
  id: number,
  payload: Partial<VehiculoCreate>
): Promise<Vehiculo> {
  const { data } = await http.put<Vehiculo>(
    `/api/vehiculos/${id}/`,
    payload
  );

  return data;
}

export async function deleteVehiculoApi(
  id: number
): Promise<void> {
  await http.delete(`/api/vehiculos/${id}/`);
}