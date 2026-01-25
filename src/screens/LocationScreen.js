import { useState } from "react";
import { View, Text, Pressable, ActivityIndicator, Alert } from "react-native";
import * as Location from "expo-location";
import MapPreview from "../components/MapPreview";

export default function LocationScreen({ navigation, route }) {
  const [loading, setLoading] = useState(false);
  const [pickedLocation, setPickedLocation] = useState(null);

  const requestPermission = async () => {
    const { status } = await Location.requestForegroundPermissionsAsync();
    if (status !== "granted") {
      Alert.alert("Permiso requerido", "Necesitamos tu ubicación para el envío.");
      return false;
    }
    return true;
  };

  const handleGetLocation = async () => {
    const ok = await requestPermission();
    if (!ok) return;

    setLoading(true);
    try {
      const loc = await Location.getCurrentPositionAsync({});
      const coords = {
        latitude: loc.coords.latitude,
        longitude: loc.coords.longitude,
      };
      setPickedLocation(coords);
    } catch (e) {
      Alert.alert("Error", "No se pudo obtener la ubicación.");
    } finally {
      setLoading(false);
    }
  };

  const handleConfirm = () => {
    if (!pickedLocation) {
      Alert.alert("Falta ubicación", "Primero obtené tu ubicación.");
      return;
    }

    // Devolvemos coords al Carrito por params
    navigation.navigate("Cart", { pickedLocation });
  };

  return (
    <View style={{ flex: 1, padding: 16, gap: 12 }}>
      <Text style={{ fontSize: 22, fontWeight: "700" }}>Ubicación de envío</Text>

      <MapPreview location={pickedLocation} />

      <View style={{ flexDirection: "row", gap: 10, flexWrap: "wrap" }}>
        <Pressable
          onPress={handleGetLocation}
          style={{
            paddingVertical: 12,
            paddingHorizontal: 14,
            borderWidth: 1,
            borderRadius: 10,
          }}
        >
          {loading ? <ActivityIndicator /> : <Text>Obtener ubicación</Text>}
        </Pressable>

        <Pressable
          onPress={handleConfirm}
          style={{
            paddingVertical: 12,
            paddingHorizontal: 14,
            borderWidth: 1,
            borderRadius: 10,
          }}
        >
          <Text>Confirmar</Text>
        </Pressable>
      </View>
    </View>
  );
}
