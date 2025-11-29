from django.db import models
from django.core.validators import MinLengthValidator

class Company(models.Model):
    # ID is created automatically by Django as Primary Key
    
    company_name = models.CharField(
        max_length=255,
        validators=[MinLengthValidator(5)] # Constraint: Min 5 chars
    )
    
    email_id = models.EmailField() # Constraint: Valid Email format
    
    company_code = models.CharField(
        max_length=50,
        unique=True, # Constraint: Unique
        blank=True,  # Allowed to be empty in form
        null=True    # Allowed to be empty in DB
    )
    
    website = models.URLField(
        blank=True,
        null=True    # Constraint: Valid URL, not mandatory
    )
    
    created_time = models.DateTimeField(
        auto_now_add=True # Constraint: Auto-generated timestamp
    )

    def __str__(self):
        return self.company_name