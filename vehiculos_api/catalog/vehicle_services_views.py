from datetime import datetime, timezone

from rest_framework.decorators import api_view, permission_classes
from rest_framework.permissions import IsAuthenticated
from rest_framework.response import Response
from rest_framework import status

from .mongo import db
from .mongo_serializers import FleetLogSerializer, RentalEventSerializer


fleet_logs = db["fleet_logs"]
rental_events = db["rental_events"]


def fix_id(doc):
    doc["id"] = str(doc["_id"])
    del doc["_id"]
    return doc


# =====================================================
# FLEET LOGS
# =====================================================

@api_view(["GET", "POST"])
@permission_classes([IsAuthenticated])
def fleet_logs_list_create(request):

    if request.method == "GET":
        query = {}

        vehicle_id = request.query_params.get("vehicle_id")
        action = request.query_params.get("action")
        source = request.query_params.get("source")

        if vehicle_id:
            try:
                query["vehicle_id"] = int(vehicle_id)
            except ValueError:
                return Response(
                    {"detail": "vehicle_id debe ser un número"},
                    status=status.HTTP_400_BAD_REQUEST
                )

        if action:
            query["action"] = action

        if source:
            query["source"] = source

        docs = [
            fix_id(doc)
            for doc in fleet_logs.find(query).sort("created_at", -1)
        ]

        return Response(docs)

    serializer = FleetLogSerializer(data=request.data)
    serializer.is_valid(raise_exception=True)

    data = serializer.validated_data
    data["created_at"] = datetime.now(timezone.utc)

    result = fleet_logs.insert_one(data)

    doc = fleet_logs.find_one({"_id": result.inserted_id})

    return Response(
        fix_id(doc),
        status=status.HTTP_201_CREATED
    )


# =====================================================
# RENTAL EVENTS
# =====================================================

@api_view(["GET", "POST"])
@permission_classes([IsAuthenticated])
def rental_events_list_create(request):

    if request.method == "GET":
        query = {}

        rental_id = request.query_params.get("rental_id")
        event_type = request.query_params.get("event_type")
        source = request.query_params.get("source")

        if rental_id:
            try:
                query["rental_id"] = int(rental_id)
            except ValueError:
                return Response(
                    {"detail": "rental_id debe ser un número"},
                    status=status.HTTP_400_BAD_REQUEST
                )

        if event_type:
            query["event_type"] = event_type

        if source:
            query["source"] = source

        docs = [
            fix_id(doc)
            for doc in rental_events.find(query).sort("created_at", -1)
        ]

        return Response(docs)

    serializer = RentalEventSerializer(data=request.data)
    serializer.is_valid(raise_exception=True)

    data = serializer.validated_data
    data["created_at"] = datetime.now(timezone.utc)

    result = rental_events.insert_one(data)

    doc = rental_events.find_one({"_id": result.inserted_id})

    return Response(
        fix_id(doc),
        status=status.HTTP_201_CREATED
    )