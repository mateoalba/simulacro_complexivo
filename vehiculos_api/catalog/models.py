from django.db import models


class Vehiculo(models.Model):
    id = models.BigAutoField(primary_key=True)
    placa = models.CharField(max_length=10, unique=True)
    marca = models.CharField(max_length=40)
    tarifa_diaria = models.DecimalField(max_digits=10, decimal_places=2)
    disponible = models.BooleanField(default=True)

    class Meta:
        db_table = "vehicles"

    def __str__(self):
        return f"{self.marca} - {self.placa}"


class Alquiler(models.Model):

    class Estado(models.TextChoices):
        RESERVED = "RESERVED", "Reservado"
        ACTIVE = "ACTIVE", "Activo"
        CLOSED = "CLOSED", "Cerrado"
        CANCELLED = "CANCELLED", "Cancelado"

    id = models.BigAutoField(primary_key=True)
    vehiculo = models.ForeignKey(
        Vehiculo,
        on_delete=models.PROTECT,
        db_column="vehicle_id",
        related_name="alquileres"
    )
    nombre_cliente = models.CharField(max_length=120)
    total = models.DecimalField(max_digits=10, decimal_places=2)
    estado = models.CharField(
        max_length=20,
        choices=Estado.choices
    )
    creado_en = models.DateTimeField(auto_now_add=True)

    class Meta:
        db_table = "rentals"

    def __str__(self):
        return f"{self.nombre_cliente} - {self.vehiculo.placa}"