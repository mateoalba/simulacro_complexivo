from rest_framework import serializers
from .models import Vehiculo, Alquiler


class VehiculoSerializer(serializers.ModelSerializer):
    class Meta:
        model = Vehiculo
        fields = [
            "id",
            "placa",
            "marca",
            "tarifa_diaria",
            "disponible",
        ]


class AlquilerSerializer(serializers.ModelSerializer):
    class Meta:
        model = Alquiler
        fields = [
            "id",
            "vehiculo",
            "nombre_cliente",
            "total",
            "estado",
            "creado_en",
        ]