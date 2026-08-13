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
  FormControlLabel,
  Switch,
} from "@mui/material";

import EditIcon from "@mui/icons-material/Edit";
import DeleteIcon from "@mui/icons-material/Delete";

import {
  type Vehiculo,
  listVehiculosAdminApi,
  createVehiculoApi,
  updateVehiculoApi,
  deleteVehiculoApi,
} from "../api/vehiculos.api";

export default function AdminVehiculosPage() {
  const [items, setItems] = useState<Vehiculo[]>([]);
  const [error, setError] = useState("");

  const [editId, setEditId] = useState<number | null>(null);

  const [placa, setPlaca] = useState("");
  const [marca, setMarca] = useState("");
  const [tarifaDiaria, setTarifaDiaria] = useState("");
  const [disponible, setDisponible] = useState(true);

  const load = async () => {
    try {
      setError("");

      const data = await listVehiculosAdminApi();

      if (Array.isArray(data)) {
        setItems(data);
      } else {
        setItems(data.results);
      }
    } catch {
      setError(
        "No se pudieron cargar los vehículos. ¿Login? ¿Token admin?"
      );
    }
  };

  useEffect(() => {
    load();
  }, []);

  const clearForm = () => {
    setEditId(null);
    setPlaca("");
    setMarca("");
    setTarifaDiaria("");
    setDisponible(true);
  };

  const save = async () => {
    try {
      setError("");

      if (!placa.trim()) {
        return setError("La placa es requerida");
      }

      if (!marca.trim()) {
        return setError("La marca es requerida");
      }

      if (!tarifaDiaria.trim()) {
        return setError("La tarifa diaria es requerida");
      }

      const tarifa = Number(tarifaDiaria);

      if (Number.isNaN(tarifa) || tarifa < 0) {
        return setError(
          "La tarifa diaria debe ser un número válido"
        );
      }

      const payload = {
        placa: placa.trim(),
        marca: marca.trim(),
        tarifa_diaria: tarifa,
        disponible,
      };

      if (editId !== null) {
        await updateVehiculoApi(editId, payload);
      } else {
        await createVehiculoApi(payload);
      }

      clearForm();
      await load();
    } catch {
      setError(
        "No se pudo guardar el vehículo. ¿Token admin? ¿La placa ya existe?"
      );
    }
  };

  const startEdit = (v: Vehiculo) => {
    setEditId(v.id);
    setPlaca(v.placa);
    setMarca(v.marca);
    setTarifaDiaria(String(v.tarifa_diaria));
    setDisponible(v.disponible);
  };

  const remove = async (id: number) => {
    try {
      setError("");

      await deleteVehiculoApi(id);

      await load();
    } catch {
      setError(
        "No se pudo eliminar el vehículo. ¿Tiene alquileres asociados? ¿Token admin?"
      );
    }
  };

  return (
    <Container sx={{ mt: 3 }}>
      <Paper sx={{ p: 3 }}>
        <Typography variant="h5" sx={{ mb: 2 }}>
          Admin Vehículos
        </Typography>

        {error && (
          <Alert severity="error" sx={{ mb: 2 }}>
            {error}
          </Alert>
        )}

        <Stack spacing={2} sx={{ mb: 3 }}>
          <Stack
            direction={{ xs: "column", md: "row" }}
            spacing={2}
          >
            <TextField
              label="Placa"
              value={placa}
              onChange={(e) =>
                setPlaca(e.target.value.toUpperCase())
              }
              inputProps={{ maxLength: 10 }}
              fullWidth
            />

            <TextField
              label="Marca"
              value={marca}
              onChange={(e) =>
                setMarca(e.target.value)
              }
              inputProps={{ maxLength: 40 }}
              fullWidth
            />

            <TextField
              label="Tarifa diaria"
              type="number"
              value={tarifaDiaria}
              onChange={(e) =>
                setTarifaDiaria(e.target.value)
              }
              inputProps={{
                min: 0,
                step: "0.01",
              }}
              fullWidth
            />
          </Stack>

          <Stack
            direction={{ xs: "column", sm: "row" }}
            spacing={2}
            alignItems={{ sm: "center" }}
          >
            <FormControlLabel
              control={
                <Switch
                  checked={disponible}
                  onChange={(e) =>
                    setDisponible(e.target.checked)
                  }
                />
              }
              label={
                disponible
                  ? "Disponible"
                  : "No disponible"
              }
            />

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
              <TableCell>Placa</TableCell>
              <TableCell>Marca</TableCell>
              <TableCell>Tarifa diaria</TableCell>
              <TableCell>Disponible</TableCell>
              <TableCell align="right">
                Acciones
              </TableCell>
            </TableRow>
          </TableHead>

          <TableBody>
            {items.map((v) => (
              <TableRow key={v.id}>
                <TableCell>
                  {v.id}
                </TableCell>

                <TableCell>
                  {v.placa}
                </TableCell>

                <TableCell>
                  {v.marca}
                </TableCell>

                <TableCell>
                  ${v.tarifa_diaria}
                </TableCell>

                <TableCell>
                  {v.disponible ? "Sí" : "No"}
                </TableCell>

                <TableCell align="right">
                  <IconButton
                    onClick={() => startEdit(v)}
                  >
                    <EditIcon />
                  </IconButton>

                  <IconButton
                    onClick={() => remove(v.id)}
                  >
                    <DeleteIcon />
                  </IconButton>
                </TableCell>
              </TableRow>
            ))}

            {items.length === 0 && (
              <TableRow>
                <TableCell
                  colSpan={6}
                  align="center"
                >
                  No hay vehículos registrados.
                </TableCell>
              </TableRow>
            )}
          </TableBody>
        </Table>
      </Paper>
    </Container>
  );
}