from django.db import models

# Create your models here.
class Alquiler(models.Model):
    clienta = models.ForeignKey('clientas.Clienta', on_delete=models.CASCADE)
    vestido = models.ForeignKey('vestidos.Vestido', on_delete=models.CASCADE)
    fecha_inicio = models.DateField()
    fecha_fin = models.DateField()
    estado = models.CharField(max_length=20)