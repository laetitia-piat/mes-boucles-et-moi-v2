from django.contrib import admin
from .models import Category, Product, Review


@admin.register(Category)
class CategoryAdmin(admin.ModelAdmin):
    list_display = ("name", "slug", "is_active", "created_at")
    list_filter = ("is_active",)
    search_fields = ("name", "description")
    prepopulated_fields = {"slug": ("name",)}
    ordering = ("name",)


@admin.register(Product)
class ProductAdmin(admin.ModelAdmin):
    list_display = (
        "name",
        "reference",
        "category",
        "collection",
        "price",
        "stock",
        "is_active",
        "is_featured",
    )
    list_filter = ("category", "collection", "is_active", "is_featured")
    search_fields = ("name", "reference", "description")
    list_editable = ("price", "stock", "is_active", "is_featured")
    ordering = ("name",)


@admin.register(Review)
class ReviewAdmin(admin.ModelAdmin):
    list_display = (
        "customer_name",
        "product",
        "rating",
        "is_approved",
        "created_at",
    )

    list_filter = (
        "is_approved",
        "rating",
        "created_at",
    )

    search_fields = (
        "customer_name",
        "product__name",
        "comment",
    )

    list_editable = ("is_approved",)

    readonly_fields = ("created_at",)

    ordering = ("-created_at",)
