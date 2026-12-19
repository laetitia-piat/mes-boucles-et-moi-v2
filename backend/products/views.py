from rest_framework import generics
from .models import Category, Product
from .serializers import CategorySerializer, ProductSerializer

# recupère tous les produits actifs et leurs catégories et collections actives, ainsi 
# que les avis associés pour les afficher dans la liste des produits et les détails d'un produit spécifique.
class ProductListView(generics.ListAPIView):
    serializer_class = ProductSerializer

    def get_queryset(self):
        return Product.objects.filter(
            is_active=True,
            category__is_active=True
        ).select_related(
            "category",
            "collection"
        ).prefetch_related(
            "reviews"
        )

# récupère un bijou précis
class ProductDetailView(generics.RetrieveAPIView):
    serializer_class = ProductSerializer
    lookup_field = "id"

    def get_queryset(self):
        return Product.objects.filter(
            is_active=True,
            category__is_active=True
        ).select_related(
            "category",
            "collection"
        ).prefetch_related(
            "reviews"
        )

class CategoryListView(generics.ListAPIView):
    queryset = Category.objects.filter(is_active=True)
    serializer_class = CategorySerializer