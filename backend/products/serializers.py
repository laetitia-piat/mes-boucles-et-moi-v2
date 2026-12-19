from rest_framework import serializers
from .models import Category, Product, Review


class CategorySerializer(serializers.ModelSerializer):
    class Meta:
        model = Category
        fields = [
            "id",
            "name",
            "slug",
            "description",
            "image",
            "is_active",
        ]


class ReviewSerializer(serializers.ModelSerializer):
    class Meta:
        model = Review
        fields = [
            "id",
            "customer_name",
            "rating",
            "comment",
            "created_at",
        ]
        read_only_fields = fields


class ProductSerializer(serializers.ModelSerializer):
    category_name = serializers.CharField(
        source="category.name",
        read_only=True
    )

    category_slug = serializers.CharField(
        source="category.slug",
        read_only=True
    )

    collection_name = serializers.CharField(
        source="collection.name",
        read_only=True,
        allow_null=True
    )

    collection_slug = serializers.CharField(
        source="collection.slug",
        read_only=True,
        allow_null=True
    )

    average_rating = serializers.FloatField(read_only=True, allow_null=True)
    reviews_count = serializers.IntegerField(read_only=True)

    reviews = serializers.SerializerMethodField()

    class Meta:
        model = Product
        fields = [
            "id",
            "reference",
            "name",
            "description",
            "price",
            "stock",
            "image",
            "is_active",
            "is_featured",
            "category",
            "category_name",
            "category_slug",
            "collection_name",
            "collection_slug",
            "average_rating",
            "reviews_count",
            "reviews",
        ]

    def get_reviews(self, obj):
        approved_reviews = obj.reviews.filter(is_approved=True)
        return ReviewSerializer(approved_reviews, many=True).data