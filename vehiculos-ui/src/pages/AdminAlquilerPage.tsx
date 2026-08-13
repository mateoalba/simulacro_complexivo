import { useEffect, useState } from "react";
import {
  Container,
  Paper,
  Typography,
  TextField,
  Button,
  Stack,
  Table,
  TableHead,
  TableRow,
  TableCell,
  TableBody,
  IconButton,
  Alert,
  MenuItem,
} from "@mui/material";

import EditIcon from "@mui/icons-material/Edit";
import DeleteIcon from "@mui/icons-material/Delete";

import {
  type Alquiler,
  type EstadoAlquiler,
  listAlquileresApi,
  createAlquilerApi,
  updateAlquilerApi,
  deleteAlquilerApi,
} from "../api/alquileres.api";

export default function AdminAlquilerPage() {
  const [items, setItems] = useState<Alquiler[]>([]);

  const [vehiculo, setVehiculo] = useState("");
  const [nombreCliente, setNombreCliente] = useState("");
  const [total, setTotal] = useState("");
  const [estado, setEstado] =
    useState<EstadoAlquiler>("RESERVED");

  const [editId, setEditId] = useState<number | null>(null);
  const [error, setError] = useState("");

  const load = async () => {
    try {
      setError("");

      const data = await listAlquileresApi();

      setItems(data);
    } catch {
      setError(
        "No se pudieron cargar los alquileres. ¿Login? ¿Token válido?"
      );
    }
  };

  useEffect(() => {
    load();
  }, []);

  const clearForm = () => {
    setVehiculo("");
    setNombreCliente("");
    setTotal("");
    setEstado("RESERVED");
    setEditId(null);
  };

  const save = async () => {
    try {
      setError("");

      if (!vehiculo.trim()) {
        return setError("El ID del vehículo es requerido");
      }

      if (!nombreCliente.trim()) {
        return setError("El nombre del cliente es requerido");
      }

      if (!total.trim()) {
        return setError("El total es requerido");
      }

      const vehiculoId = Number(vehiculo);
      const totalValue = Number(total);

      if (Number.isNaN(vehiculoId)) {
        return setError("El ID del vehículo debe ser numérico");
      }

      if (Number.isNaN(totalValue)) {
        return setError("El total debe ser numérico");
      }

      const payload = {
        vehiculo: vehiculoId,
        nombre_cliente: nombreCliente.trim(),
        total: totalValue,
        estado,
      };

      if (editId !== null) {
        await updateAlquilerApi(editId, payload);
      } else {
        await createAlquilerApi(payload);
      }

      clearForm();
      await load();
    } catch {
      setError(
        "No se pudo guardar el alquiler. Verifica el vehículo, los datos y el token."
      );
    }
  };

  const startEdit = (alquiler: Alquiler) => {
    setEditId(alquiler.id);
    setVehiculo(String(alquiler.vehiculo));
    setNombreCliente(alquiler.nombre_cliente);
    setTotal(String(alquiler.total));
    setEstado(alquiler.estado);
  };

  const remove = async (id: number) => {
    try {
      setError("");

      await deleteAlquilerApi(id);

      await load();
    } catch {
      setError(
        "No se pudo eliminar el alquiler. ¿Token admin?"
      );
    }
  };

  return (
    <Container sx={{ mt: 3 }}>
      <Paper sx={{ p: 3 }}>
        <Typography variant="h5" sx={{ mb: 2 }}>
          Admin Alquileres
        </Typography>

        {error && (
          <Alert severity="error" sx={{ mb: 2 }}>
            {error}
          </Alert>
        )}

        <Stack spacing={2} sx={{ mb: 3 }}>
          <TextField
            label="ID del vehículo"
            type="number"
            value={vehiculo}
            onChange={(e) => setVehiculo(e.target.value)}
            fullWidth
          />

          <TextField
            label="Nombre del cliente"
            value={nombreCliente}
            onChange={(e) =>
              setNombreCliente(e.target.value)
            }
            fullWidth
          />

          <TextField
            label="Total"
            type="number"
            value={total}
            onChange={(e) => setTotal(e.target.value)}
            fullWidth
            inputProps={{
              min: 0,
              step: "0.01",
            }}
          />

          <TextField
            select
            label="Estado"
            value={estado}
            onChange={(e) =>
              setEstado(e.target.value as EstadoAlquiler)
            }
            fullWidth
          >
            <MenuItem value="RESERVED">
              Reservado
            </MenuItem>

            <MenuItem value="ACTIVE">
              Activo
            </MenuItem>

            <MenuItem value="CLOSED">
              Cerrado
            </MenuItem>

            <MenuItem value="CANCELLED">
              Cancelado
            </MenuItem>
          </TextField>

          <Stack
            direction={{ xs: "column", sm: "row" }}
            spacing={2}
          >
            <Button
              variant="contained"
              onClick={save}
            >
              {editId !== null ? "Actualizar" : "Crear"}
            </Button>

            <Button
              variant="outlined"
              onClick={clearForm}
            >
              Limpiar
            </Button>

            <Button
              variant="outlined"
              onClick={load}
            >
              Refrescar
            </Button>
          </Stack>
        </Stack>

        <Table size="small">
          <TableHead>
            <TableRow>
              <TableCell>ID</TableCell>
              <TableCell>Vehículo</TableCell>
              <TableCell>Cliente</TableCell>
              <TableCell>Total</TableCell>
              <TableCell>Estado</TableCell>
              <TableCell>Creado</TableCell>
              <TableCell align="right">
                Acciones
              </TableCell>
            </TableRow>
          </TableHead>

          <TableBody>
            {items.map((alquiler) => (
              <TableRow key={alquiler.id}>
                <TableCell>
                  {alquiler.id}
                </TableCell>

                <TableCell>
                  {alquiler.vehiculo}
                </TableCell>

                <TableCell>
                  {alquiler.nombre_cliente}
                </TableCell>

                <TableCell>
                  ${alquiler.total}
                </TableCell>

                <TableCell>
                  {alquiler.estado}
                </TableCell>

                <TableCell>
                  {alquiler.creado_en
                    ? new Date(
                        alquiler.creado_en
                      ).toLocaleString()
                    : "-"}
                </TableCell>

                <TableCell align="right">
                  <IconButton
                    onClick={() =>
                      startEdit(alquiler)
                    }
                  >
                    <EditIcon />
                  </IconButton>

                  <IconButton
                    onClick={() =>
                      remove(alquiler.id)
                    }
                  >
                    <DeleteIcon />
                  </IconButton>
                </TableCell>
              </TableRow>
            ))}

            {items.length === 0 && (
              <TableRow>
                <TableCell
                  colSpan={7}
                  align="center"
                >
                  No hay alquileres registrados.
                </TableCell>
              </TableRow>
            )}
          </TableBody>
        </Table>
      </Paper>
    </Container>
  );
}