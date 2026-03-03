from rest_framework import generics
from .models import Vestido
from .serializers import VestidoSerializer

class VestidoListAPIView(generics.ListAPIView):
    queryset = Vestido.objects.all().order_by('-id')
    serializer_class = VestidoSerializer