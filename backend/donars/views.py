from django.shortcuts import render
from rest_framework.decorators import api_view
from rest_framework.response import Response
from rest_framework import status
from .models import Donar


# Create your views here.
@api_view(["POST"])
def register_donar(request) -> Response:
    """Registers a donar"""

    try:
        Donar.objects.create(
            name=request.data.get("name"),
            email=request.data.get("email"),
            phone_number=request.data.get("phone_number"),
            blood_group=request.data.get("blood_group"),
            address=request.data.get("address"),
        )
    except Exception:
        return Response(
            {"msg": "Failed to register"}, status.HTTP_417_EXPECTATION_FAILED
        )
    return Response({"msg": "Donar registered successfully"}, status.HTTP_201_CREATED)


@api_view(["GET"])
def registered_donars_count_in_group(request) -> Response:
    """Gives the no.of registered donars in the given blood group."""

    group: str = request.query_params.get("group")
    print(f"Received group: {group}")
    donar_count: int = Donar.objects.filter(blood_group=group).count()

    return Response({"donar_count": donar_count}, status.HTTP_200_OK)
