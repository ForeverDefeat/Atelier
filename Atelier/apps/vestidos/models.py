from django.db import models

# Create your models here.
class Vestido(models.Model):
    nombre = models.CharField(max_length=100)
    descripcion = models.TextField()
    talla = models.CharField(max_length=10)
    precio = models.DecimalField(max_digits=8, decimal_places=2)
    estado = models.CharField(max_length=20)
    imagen = models.ImageField(upload_to='vestidos/')

    def __str__(self):
        return self.nombre