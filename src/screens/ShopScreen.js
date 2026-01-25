import { useMemo, useState } from "react";
import { FlatList, View, Text, ActivityIndicator } from "react-native";
import CategoryItem from "../components/CategoryItem";
import ProductItem from "../components/ProductItem";
import { useGetCategoriesQuery, useGetProductsQuery } from "../services/shopService";

export default function ShopScreen({ navigation }) {
  const [selectedCategoryId, setSelectedCategoryId] = useState("all");

  const { data: categories = [], isLoading: loadingCats, error: errCats } = useGetCategoriesQuery();
  const { data: products = [], isLoading: loadingProds, error: errProds } = useGetProductsQuery();

  const filteredProducts = useMemo(() => {
    if (selectedCategoryId === "all") return products;
    return products.filter((p) => p.categoryId === selectedCategoryId);
  }, [selectedCategoryId, products]);

  const loading = loadingCats || loadingProds;
  const error = errCats || errProds;

  if (loading) {
    return (
      <View style={{ flex: 1, alignItems: "center", justifyContent: "center" }}>
        <ActivityIndicator />
        <Text style={{ marginTop: 8 }}>Cargando catálogo...</Text>
      </View>
    );
  }

  if (error) {
    return (
      <View style={{ flex: 1, padding: 16, justifyContent: "center" }}>
        <Text style={{ fontSize: 18, fontWeight: "700" }}>Error cargando datos</Text>
        <Text style={{ marginTop: 8, opacity: 0.8 }}>
          Revisá tu URL de Firebase DB y que existan /categories y /products.
        </Text>
      </View>
    );
  }

  return (
    <View style={{ flex: 1, paddingTop: 16 }}>
      <Text style={{ fontSize: 22, fontWeight: "700", paddingHorizontal: 12 }}>
        Gareza Shop
      </Text>

      {/* Categorías */}
      <FlatList
        data={[{ id: "all", title: "Todos" }, ...categories]}
        keyExtractor={(item) => item.id}
        horizontal
        showsHorizontalScrollIndicator={false}
        contentContainerStyle={{ paddingHorizontal: 12, paddingVertical: 12 }}
        renderItem={({ item }) => (
          <CategoryItem item={item} onPress={() => setSelectedCategoryId(item.id)} />
        )}
      />

      {/* Productos */}
      <FlatList
        data={filteredProducts}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => (
          <ProductItem
            item={item}
            onPress={() => navigation.navigate("ProductDetail", { productId: item.id })}
          />
        )}
        showsVerticalScrollIndicator={false}
        initialNumToRender={6}
        maxToRenderPerBatch={6}
        windowSize={7}
      />
    </View>
  );
}
