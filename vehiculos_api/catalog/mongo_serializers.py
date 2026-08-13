from rest_framework import serializers


class FleetLogSerializer(serializers.Serializer):
    vehicle_id = serializers.IntegerField()
    action = serializers.ChoiceField(
        choices=[
            "CREATED",
            "UPDATED",
            "MAINTENANCE",
            "DISABLED",
        ]
    )
    note = serializers.CharField(required=False, allow_blank=True)
    source = serializers.ChoiceField(
        choices=[
            "SYSTEM",
            "MOBILE",
        ]
    )
    created_at = serializers.DateTimeField(read_only=True)


class RentalEventSerializer(serializers.Serializer):
    rental_id = serializers.IntegerField()
    event_type = serializers.ChoiceField(
        choices=[
            "CREATED",
            "PICKED_UP",
            "RETURNED",
            "PAID",
            "CANCELLED",
        ]
    )
    source = serializers.ChoiceField(
        choices=[
            "WEB",
            "MOBILE",
            "SYSTEM",
        ]
    )
    note = serializers.CharField(required=False, allow_blank=True)
    created_at = serializers.DateTimeField(read_only=True)