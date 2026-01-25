import { View, Text, FlatList, Pressable, Alert } from "react-native";
import { useDispatch, useSelector } from "react-redux";
import { clearCart, removeFromCart } from "../store/slices/cartSlice";
import { addOrder } from "../store/slices/ordersSlice";
import { usePostOrderMutation } from "../services/shopService";
import MapPreview from "../components/MapPreview";
import { useEffect, useMemo, useState } from "react";


export default function CartScreen({ navigation, route }) {
  const dispatch = useDispatch();
  const itemsObj = useSelector((state) => state.cart.items);
  const total = useSelector((state) => state.cart.total);

  const items = useMemo(() => Object.values(itemsObj), [itemsObj]);

  const localId = useSelector((state) => state.auth.localId);
  const token = useSelector((state) => state.auth.token);


  const [postOrder, { isLoading: posting }] = usePostOrderMutation();

  const handleConfirm = async () => {
    if (items.length === 0) return;

    const order = {
      createdAt: new Date().toISOString(),
      total,
      items: items.map((i) => ({
        product: i.product,
        quantity: i.quantity,
        subtotal: i.subtotal,
      })),
      shippingLocation: shippingLocation ? shippingLocation : null,
    };

    try {
      await postOrder({ localId, token, order }).unwrap();
      dispatch(clearCart());
      Alert.alert("Compra confirmada", "Tu orden se guardó en Firebase.", [
        { text: "Ver órdenes", onPress: () => navigation.navigate("OrdersTab") },
        { text: "OK" },
      ]);
    } catch (e) {
      Alert.alert("Error", "No se pudo guardar la orden.");
    }
  };

  const [shippingLocation, setShippingLocation] = useState(null);

  useEffect(() => {
    const picked = route?.params?.pickedLocation;
    if (picked) setShippingLocation(picked);
  }, [route?.params?.pickedLocation]);




  if (items.length === 0) {
    return (
      <View style={{ flex: 1, alignItems: "center", justifyContent: "center" }}>
        <Text>Tu carrito está vacío</Text>
      </View>
    );
  }

  return (
    <View style={{ flex: 1, padding: 16, gap: 12 }}>
      <Text style={{ fontSize: 22, fontWeight: "700" }}>Carrito</Text>

      <Text style={{ fontSize: 16 }}>Total: ${total}</Text>

      <Text style={{ fontSize: 16 }}>Ubicación de envío</Text>
      <MapPreview location={shippingLocation} />

      <Pressable
        onPress={() => navigation.navigate("Location")}
        style={{
          paddingVertical: 12,
          paddingHorizontal: 14,
          borderWidth: 1,
          borderRadius: 10,
          alignSelf: "flex-start",
        }}
      >
        <Text>Elegir ubicación</Text>
      </Pressable>


      <FlatList
        data={items}
        keyExtractor={(item) => item.product.id}
        renderItem={({ item }) => (
          <View
            style={{
              borderWidth: 1,
              borderRadius: 10,
              padding: 12,
              marginBottom: 10,
              gap: 6,
            }}
          >
            <Text style={{ fontSize: 16, fontWeight: "600" }}>
              {item.product.title}
            </Text>
            <Text>Cantidad: {item.quantity}</Text>
            <Text>Subtotal: ${item.subtotal}</Text>

            <Pressable
              onPress={() => dispatch(removeFromCart(item.product.id))}
              style={{
                marginTop: 6,
                paddingVertical: 10,
                paddingHorizontal: 12,
                borderWidth: 1,
                borderRadius: 10,
                alignSelf: "flex-start",
              }}
            >
              <Text>Quitar 1</Text>
            </Pressable>
          </View>
        )}
      />

      <View style={{ flexDirection: "row", gap: 10, flexWrap: "wrap" }}>
        <Pressable
          onPress={handleConfirm}
          style={{
            paddingVertical: 12,
            paddingHorizontal: 14,
            borderWidth: 1,
            borderRadius: 10,
            alignSelf: "flex-start",
          }}
        >
          <Text>Confirmar compra</Text>
        </Pressable>

        <Pressable
          onPress={() => dispatch(clearCart())}
          style={{
            paddingVertical: 12,
            paddingHorizontal: 14,
            borderWidth: 1,
            borderRadius: 10,
            alignSelf: "flex-start",
          }}
        >
          <Text>Vaciar carrito</Text>
        </Pressable>
      </View>
    </View>
  );
}
