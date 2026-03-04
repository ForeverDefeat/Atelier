# alquileres/urls.py

from django.urls import path
from .views import (
    AlquilerListCreateAPIView,
    AlquilerRetrieveUpdateDestroyAPIView
)

urlpatterns = [
    path('', AlquilerListCreateAPIView.as_view(), name='alquiler-list-create'),
    path('<int:pk>/', AlquilerRetrieveUpdateDestroyAPIView.as_view(), name='alquiler-detail'),
]