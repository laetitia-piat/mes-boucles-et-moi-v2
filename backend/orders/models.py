import uuid
from django.db import models
from customers.models import Customer
from products.models import Product

class Order(models.Model):

    class OrderStatus(models.TextChoices):
        PENDING = "pending", "En attente"
        CONFIRMED = "confirmed", "Confirmée"
        PREPARING = "preparing", "En préparation"
        SHIPPED = "shipped", "Expédiée"
        DELIVERED = "delivered", "Livrée"
        CANCELLED = "cancelled", "Annulée"

    class PaymentStatus(models.TextChoices):
        PENDING = "pending", "En attente"
        PAID = "paid", "Payée"
        FAILED = "failed", "Échouée"
        REFUNDED = "refunded", "Remboursée"

    class DeliveryMethod(models.TextChoices):
        HOME = "home", "Livraison à domicile"
        RELAY = "relay", "Point relais"

    order_number = models.CharField(
        max_length=20,
        unique=True,
        editable=False,
        verbose_name="Numéro de commande"
    )

    customer = models.ForeignKey(
        Customer,
        on_delete=models.PROTECT,
        related_name="orders",
        verbose_name="Client"
    )

    order_status = models.CharField(
        max_length=20,
        choices=OrderStatus.choices,
        default=OrderStatus.PENDING,
        verbose_name="Statut de commande"
    )

    payment_status = models.CharField(
        max_length=20,
        choices=PaymentStatus.choices,
        default=PaymentStatus.PENDING,
        verbose_name="Statut du paiement"
    )

    delivery_method = models.CharField(
        max_length=10,
        choices=DeliveryMethod.choices,
        verbose_name="Mode de livraison"
    )

    delivery_first_name = models.CharField(max_length=100)
    delivery_last_name = models.CharField(max_length=100)
    delivery_address = models.CharField(max_length=255, blank=True)
    delivery_address_complement = models.CharField(max_length=255, blank=True)
    delivery_postal_code = models.CharField(max_length=20, blank=True)
    delivery_city = models.CharField(max_length=100, blank=True)
    delivery_country = models.CharField(max_length=100, default="France")

    relay_name = models.CharField(max_length=150, blank=True)
    relay_address = models.CharField(max_length=255, blank=True)
    relay_postal_code = models.CharField(max_length=20, blank=True)
    relay_city = models.CharField(max_length=100, blank=True)
    relay_id = models.CharField(max_length=100, blank=True)

    shipping_cost = models.DecimalField(max_digits=8, decimal_places=2, default=0)
    total_amount = models.DecimalField(max_digits=8, decimal_places=2, default=0)

    created_at = models.DateTimeField(auto_now_add=True)
    updated_at = models.DateTimeField(auto_now=True)

    class Meta:
        verbose_name = "Commande"
        verbose_name_plural = "Commandes"
        ordering = ["-created_at"]

    def calculate_total(self):
        items_total = sum(
            item.subtotal for item in self.items.all()
        )

        self.total_amount = items_total + self.shipping_cost

        Order.objects.filter(pk=self.pk).update(
            total_amount=self.total_amount
        )

    def save(self, *args, **kwargs):
        if not self.order_number:
            self.order_number = uuid.uuid4().hex[:12].upper()
        super().save(*args, **kwargs)

    def __str__(self):
        return self.order_number


class OrderItem(models.Model):
    order = models.ForeignKey(
        Order,
        on_delete=models.CASCADE,
        related_name="items",
        verbose_name="Commande"
    )

    product = models.ForeignKey(
        Product,
        on_delete=models.PROTECT,
        related_name="order_items",
        verbose_name="Bijou"
    )

    product_name = models.CharField(max_length=150, verbose_name="Nom du bijou")
    product_reference = models.CharField(max_length=50, verbose_name="Référence")
    unit_price = models.DecimalField(max_digits=8, decimal_places=2, verbose_name="Prix unitaire")
    quantity = models.PositiveIntegerField(default=1, verbose_name="Quantité")

    class Meta:
        verbose_name = "Article commandé"
        verbose_name_plural = "Articles commandés"

    def save(self, *args, **kwargs):
        if self.product and not self.pk:
            self.product_name = self.product.name
            self.product_reference = self.product.reference
            self.unit_price = self.product.price

        super().save(*args, **kwargs)
    
    @property
    def subtotal(self):
        return self.unit_price * self.quantity

    def __str__(self):
        return f"{self.product_name} x {self.quantity}"
