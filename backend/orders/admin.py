from django.contrib import admin
from .models import Order, OrderItem



class OrderItemInline(admin.TabularInline):
    model = OrderItem
    extra = 0

    fields = (
        "product",
        "product_name",
        "product_reference",
        "unit_price",
        "quantity",
        "display_subtotal",
    )

    readonly_fields = (
        "product_name",
        "product_reference",
        "unit_price",
        "display_subtotal",
    )

    def display_subtotal(self, obj):
        if obj.pk:
            return f"{obj.subtotal:.2f} €"
        return "—"

    display_subtotal.short_description = "Sous-total"



@admin.register(Order)
class OrderAdmin(admin.ModelAdmin):
    list_display = (
        "order_number",
        "customer",
        "created_at",
        "order_status",
        "payment_status",
        "delivery_method",
        "total_amount",
    )

    list_filter = (
        "order_status",
        "payment_status",
        "delivery_method",
        "created_at",
    )

    search_fields = (
        "order_number",
        "customer__first_name",
        "customer__last_name",
        "customer__email",
    )

    readonly_fields = (
        "order_number",
        "created_at",
        "updated_at",
    )

    inlines = [OrderItemInline]
    ordering = ("-created_at",)