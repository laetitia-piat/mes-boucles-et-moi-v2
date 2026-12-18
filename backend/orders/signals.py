
from django.db.models.signals import post_save, post_delete
from django.dispatch import receiver

from .models import Order, OrderItem


@receiver(post_save, sender=OrderItem)
@receiver(post_delete, sender=OrderItem)
def update_order_total_from_item(sender, instance, **kwargs):
    instance.order.calculate_total()


@receiver(post_save, sender=Order)
def update_order_total_from_order(sender, instance, created, **kwargs):
    if not created:
        instance.calculate_total()
