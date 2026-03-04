# alquileres/serializers.py

from rest_framework import serializers
from .models import Alquiler
from apps.vestidos.models import Vestido
from apps.clientas.models import Clienta


class AlquilerSerializer(serializers.ModelSerializer):
    
    class Meta:
        model = Alquiler
        fields = '__all__'

    def validate(self, data):
        """
        Validación para evitar reservas en fechas ocupadas
        """
        vestido = data.get("vestido")
        fecha_inicio = data.get("fecha_inicio")
        fecha_fin = data.get("fecha_fin")

        if fecha_inicio and fecha_fin and fecha_inicio > fecha_fin:
            raise serializers.ValidationError(
                "La fecha de inicio no puede ser mayor que la fecha de fin."
            )

        # Verificar solapamiento de fechas
        if vestido and fecha_inicio and fecha_fin:
            conflictos = Alquiler.objects.filter(
                vestido=vestido,
                fecha_inicio__lte=fecha_fin,
                fecha_fin__gte=fecha_inicio
            )

            if self.instance:
                conflictos = conflictos.exclude(pk=self.instance.pk)

            if conflictos.exists():
                raise serializers.ValidationError(
                    "El vestido ya está reservado en esas fechas."
                )

        return data