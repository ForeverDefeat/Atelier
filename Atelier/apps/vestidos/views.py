from rest_framework.viewsets import ModelViewSet
from rest_framework.permissions import IsAdminUser, AllowAny
from .models import Vestido
from .serializers import VestidoSerializer

class VestidoViewSet(ModelViewSet):
    queryset = Vestido.objects.all().order_by('-id')
    serializer_class = VestidoSerializer

    def get_permissions(self):
        if self.action in ['update', 'partial_update', 'destroy', 'create']:
            return [IsAdminUser()]
        return [AllowAny()]