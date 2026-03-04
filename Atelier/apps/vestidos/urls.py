from rest_framework.routers import DefaultRouter
from .views import VestidoViewSet

router = DefaultRouter()
router.register(r'vestidos', VestidoViewSet, basename='vestidos')

urlpatterns = router.urls