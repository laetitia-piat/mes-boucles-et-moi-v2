from django.contrib import admin
from .models import Category, Product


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
