from rest_framework import generics
from .models import Collection
from .serializers import (
    CollectionSerializer,
    CollectionDetailSerializer,
)


class CollectionListView(generics.ListAPIView):
    serializer_class = CollectionSerializer

    def get_queryset(self):
        return Collection.objects.filter(
            is_active=True
        )


class CollectionDetailView(generics.RetrieveAPIView):
    serializer_class = CollectionDetailSerializer
    lookup_field = "slug"

    def get_queryset(self):
        return Collection.objects.filter(
            is_active=True
        ).prefetch_related(
            "products",
            "products__reviews"
        )