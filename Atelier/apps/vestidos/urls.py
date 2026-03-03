from django.urls import path
from .views import VestidoListAPIView

urlpatterns = [
    path('vestidos/', VestidoListAPIView.as_view(), name='vestidos-list'),
]