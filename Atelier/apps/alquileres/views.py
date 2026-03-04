# alquileres/views.py

from rest_framework import generics
from .models import Alquiler
from .serializers import AlquilerSerializer
from rest_framework.permissions import AllowAny, IsAuthenticated


class AlquilerListCreateAPIView(generics.ListCreateAPIView):
    queryset = Alquiler.objects.all()
    serializer_class = AlquilerSerializer
    permission_classes = [AllowAny]  # puedes cambiar luego


class AlquilerRetrieveUpdateDestroyAPIView(generics.RetrieveUpdateDestroyAPIView):
    queryset = Alquiler.objects.all()
    serializer_class = AlquilerSerializer
    permission_classes = [IsAuthenticated]