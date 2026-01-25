import { View, Text, FlatList, ActivityIndicator } from "react-native";
import { useSelector } from "react-redux";
import { useGetOrdersQuery } from "../services/shopService";

function formatDate(iso) {
  const d = new Date(iso);
  return d.toLocaleString();
}

export default function OrdersScreen() {
  const localId = useSelector((state) => state.auth.localId);
  const { data: orders = [], isLoading, error } = useGetOrdersQuery({ localId });

  if (isLoading) {
    return (
      <View style={{ flex: 1, alignItems: "center", justifyContent: "center" }}>
        <ActivityIndicator />
        <Text style={{ marginTop: 8 }}>Cargando órdenes...</Text>
      </View>
    );
  }

  if (error) {
    return (
      <View style={{ flex: 1, padding: 16, justifyContent: "center" }}>
        <Text style={{ fontSize: 18, fontWeight: "700" }}>Error cargando órdenes</Text>
        <Text style={{ marginTop: 8, opacity: 0.8 }}>
          Revisá permisos/estructura en Firebase (/orders/{localId})
        </Text>
      </View>
    );
  }

  if (!orders || orders.length === 0) {
    return (
      <View style={{ flex: 1, alignItems: "center", justifyContent: "center" }}>
        <Text>No tenés órdenes todavía</Text>
      </View>
    );
  }

  return (
    <View style={{ flex: 1, padding: 16, gap: 12 }}>
      <Text style={{ fontSize: 22, fontWeight: "700" }}>Órdenes</Text>

      <FlatList
        data={orders}
        keyExtractor={(o) => o.id}
        renderItem={({ item }) => {
          const itemsCount = (item.items || []).reduce(
            (acc, it) => acc + (it?.quantity || 0),
            0
          );

          return (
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
                Orden #{String(item.id).slice(0, 6).toUpperCase()}
              </Text>

              <Text>Fecha: {item.createdAt ? formatDate(item.createdAt) : "-"}</Text>
              <Text>Total: ${item.total ?? 0}</Text>
              <Text style={{ opacity: 0.8 }}>Items: {itemsCount}</Text>

              {item.shippingLocation ? (
                <Text style={{ opacity: 0.8 }}>
                  Envío: {item.shippingLocation.latitude?.toFixed?.(4)},{" "}
                  {item.shippingLocation.longitude?.toFixed?.(4)}
                </Text>
              ) : (
                <Text style={{ opacity: 0.6 }}>Envío: (sin ubicación)</Text>
              )}
            </View>
          );
        }}
      />
    </View>
  );
}
