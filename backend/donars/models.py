from django.db import models


# Create your models here.
class Donar(models.Model):
    class Meta:
        db_table = "donars"

    name = models.CharField(max_length=255)
    email = models.EmailField()
    phone_number = models.CharField(max_length=10)
    blood_group = models.CharField(max_length=3)
    address = models.TextField()
