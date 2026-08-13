from rest_framework import viewsets
from rest_framework.permissions import AllowAny
from django_filters.rest_framework import DjangoFilterBackend
from rest_framework.filters import SearchFilter, OrderingFilter

from .models import Vehiculo, Alquiler
from .serializers import VehiculoSerializer, AlquilerSerializer
from .permissions import IsAdminOrReadOnly


class VehiculoViewSet(viewsets.ModelViewSet):
    queryset = Vehiculo.objects.all().order_by("-id")
    serializer_class = VehiculoSerializer
    permission_classes = [IsAdminOrReadOnly]

    filter_backends = [
        DjangoFilterBackend,
        SearchFilter,
        OrderingFilter,
    ]

    filterset_fields = [
        "marca",
        "disponible",
    ]

    search_fields = [
        "marca",
        "placa",
    ]

    ordering_fields = [
        "id",
        "marca",
        "placa",
        "tarifa_diaria",
        "disponible",
    ]

    def get_permissions(self):
        # Público: SOLO listar vehículos
        if self.action == "list":
            return [AllowAny()]

        return super().get_permissions()


class AlquilerViewSet(viewsets.ModelViewSet):
    queryset = Alquiler.objects.select_related("vehiculo").all().order_by("-id")
    serializer_class = AlquilerSerializer
    permission_classes = [IsAdminOrReadOnly]

    filter_backends = [
        DjangoFilterBackend,
        SearchFilter,
        OrderingFilter,
    ]

    filterset_fields = [
        "estado",
        "vehiculo",
    ]

    search_fields = [
        "nombre_cliente",
        "vehiculo__placa",
        "vehiculo__marca",
    ]

    ordering_fields = [
        "id",
        "total",
        "estado",
        "creado_en",
    ]

    def get_permissions(self):
        # Público: SOLO listar alquileres
        if self.action == "list":
            return [AllowAny()]

        return super().get_permissions()