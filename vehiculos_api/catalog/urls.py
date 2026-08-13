from django.urls import path
from rest_framework.routers import DefaultRouter

from .views import VehiculoViewSet, AlquilerViewSet
from .service_types_views import (
    fleet_logs_list_create,
    rental_events_list_create,
)


router = DefaultRouter()

# PostgreSQL
router.register(r"vehiculos", VehiculoViewSet, basename="vehiculos")
router.register(r"alquileres", AlquilerViewSet, basename="alquileres")


urlpatterns = [
    # MongoDB
    path("fleet-logs/",fleet_logs_list_create,name="fleet-logs"),
    path("rental-events/",rental_events_list_create,name="rental-events" ),
]

urlpatterns += router.urls