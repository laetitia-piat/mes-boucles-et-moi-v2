
from django.db import models
from jewelry_collections.models import Collection


class Category(models.Model):
    name = models.CharField(max_length=100, unique=True)
    slug = models.SlugField(max_length=120, unique=True)
    description = models.TextField(blank=True)
    image = models.ImageField(
        upload_to="categories/images/",
        blank=True,
        null=True
    )
    is_active = models.BooleanField(default=True)
    created_at = models.DateTimeField(auto_now_add=True)
    updated_at = models.DateTimeField(auto_now=True)

    class Meta:
        verbose_name = "Catégorie"
        verbose_name_plural = "Catégories"
        ordering = ["name"]

    def __str__(self):
        return self.name


class Product(models.Model):
    category = models.ForeignKey(
        Category,
        on_delete=models.PROTECT,
        related_name="products",
        verbose_name="Catégorie"
    )

    collection = models.ForeignKey(
        Collection,
        on_delete=models.SET_NULL,
        related_name="products",
        blank=True,
        null=True,
        verbose_name="Collection"
    )

    reference = models.CharField(max_length=50, unique=True, verbose_name="Référence")
    name = models.CharField(max_length=150, verbose_name="Nom")
    description = models.TextField(blank=True, verbose_name="Description")
    price = models.DecimalField(max_digits=8, decimal_places=2, verbose_name="Prix")
    stock = models.PositiveIntegerField(default=0, verbose_name="Stock")

    image = models.ImageField(
        upload_to="products/images/",
        blank=True,
        null=True,
        verbose_name="Image principale"
    )

    is_active = models.BooleanField(default=True, verbose_name="Actif")
    is_featured = models.BooleanField(default=False, verbose_name="Mis en avant")

    created_at = models.DateTimeField(auto_now_add=True)
    updated_at = models.DateTimeField(auto_now=True)

    class Meta:
        verbose_name = "Bijou"
        verbose_name_plural = "Bijoux"
        ordering = ["name"]

    def __str__(self):
        return self.name
    
    @property
    def average_rating(self):
        reviews = self.reviews.filter(is_approved=True)
        ratings = reviews.aggregate(
            average=models.Avg("rating")
        )
        return ratings["average"]

    @property
    def reviews_count(self):
        return self.reviews.filter(is_approved=True).count()


class Review(models.Model):
    product = models.ForeignKey(
        Product,
        on_delete=models.CASCADE,
        related_name="reviews",
        verbose_name="Bijou"
    )

    customer_name = models.CharField(
        max_length=100,
        verbose_name="Nom du client"
    )

    rating = models.PositiveSmallIntegerField(
        choices=[
            (1, "1 étoile"),
            (2, "2 étoiles"),
            (3, "3 étoiles"),
            (4, "4 étoiles"),
            (5, "5 étoiles"),
        ],
        verbose_name="Note"
    )

    comment = models.TextField(
        blank=True,
        verbose_name="Commentaire"
    )

    is_approved = models.BooleanField(
        default=False,
        verbose_name="Avis approuvé"
    )

    created_at = models.DateTimeField(
        auto_now_add=True,
        verbose_name="Date de publication"
    )

    class Meta:
        verbose_name = "Avis client"
        verbose_name_plural = "Avis clients"
        ordering = ["-created_at"]

    def __str__(self):
        return f"{self.customer_name} - {self.product.name} ({self.rating}/5)"

