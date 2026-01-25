import { View, Text, Image, Pressable, ActivityIndicator } from "react-native";
import { useDispatch } from "react-redux";
import { addToCart } from "../store/slices/cartSlice";
import { useGetProductsQuery } from "../services/shopService";
import { PRODUCT_IMAGES } from "../constants/images";

export default function ProductDetailScreen({ route, navigation }) {
  const { productId } = route.params;
  const dispatch = useDispatch();

  const { data: products = [], isLoading } = useGetProductsQuery();
  const product = products.find((p) => p.id === productId);

  if (isLoading) {
    return (
      <View style={{ flex: 1, alignItems: "center", justifyContent: "center" }}>
        <ActivityIndicator />
      </View>
    );
  }

  if (!product) {
    return (
      <View style={{ flex: 1, alignItems: "center", justifyContent: "center" }}>
        <Text>Producto no encontrado</Text>
      </View>
    );
  }

  const imageSource =
    PRODUCT_IMAGES[product.categoryId] ?? PRODUCT_IMAGES.c1;

  return (
    <View style={{ flex: 1 }}>
      <Image
        source={imageSource}
        style={{ width: "100%", height: 260 }}
        resizeMode="cover"
      />

      <View style={{ padding: 16, gap: 10 }}>
        <Text style={{ fontSize: 22, fontWeight: "700" }}>
          {product.title}
        </Text>

        <Text style={{ fontSize: 18 }}>${product.price}</Text>

        {product.description ? (
          <Text style={{ fontSize: 14, opacity: 0.85 }}>
            {product.description}
          </Text>
        ) : null}

        <Text style={{ fontSize: 12, opacity: 0.7 }}>
          Stock: {product.stock}
        </Text>

        <Pressable
          onPress={() => dispatch(addToCart(product))}
          style={{
            marginTop: 12,
            paddingVertical: 12,
            paddingHorizontal: 14,
            borderWidth: 1,
            borderRadius: 10,
            alignSelf: "flex-start",
          }}
        >
          <Text>Agregar al carrito</Text>
        </Pressable>

        <Pressable
          onPress={() => navigation.goBack()}
          style={{
            marginTop: 10,
            paddingVertical: 12,
            paddingHorizontal: 14,
            borderWidth: 1,
            borderRadius: 10,
            alignSelf: "flex-start",
          }}
        >
          <Text>Volver</Text>
        </Pressable>
      </View>
    </View>
  );
}
