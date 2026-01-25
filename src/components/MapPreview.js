import { View, Text, Image } from "react-native";

// ⚠️ Necesita una API Key de Google Maps Static API.
// Si no querés meter key todavía, igual vas a ver el fallback.
const GOOGLE_MAPS_API_KEY = "TU_GOOGLE_MAPS_API_KEY";

function getMapPreview(lat, lng) {
  if (!GOOGLE_MAPS_API_KEY || GOOGLE_MAPS_API_KEY === "GOOGLE_MAPS_API_KEY") return null;

  const base = "https://maps.googleapis.com/maps/api/staticmap";
  const params =
    `?center=${lat},${lng}` +
    `&zoom=14&size=600x300&maptype=roadmap` +
    `&markers=color:red%7C${lat},${lng}` +
    `&key=${GOOGLE_MAPS_API_KEY}`;

  return base + params;
}

export default function MapPreview({ location }) {
  if (!location) {
    return (
      <View
        style={{
          height: 160,
          borderWidth: 1,
          borderRadius: 10,
          alignItems: "center",
          justifyContent: "center",
        }}
      >
        <Text>Sin ubicación seleccionada</Text>
      </View>
    );
  }

  const mapUrl = getMapPreview(location.latitude, location.longitude);

  if (!mapUrl) {
    return (
      <View
        style={{
          height: 160,
          borderWidth: 1,
          borderRadius: 10,
          alignItems: "center",
          justifyContent: "center",
          padding: 12,
        }}
      >
        <Text style={{ textAlign: "center" }}>
          Ubicación tomada: {location.latitude.toFixed(5)}, {location.longitude.toFixed(5)}
        </Text>
        <Text style={{ marginTop: 6, opacity: 0.7, textAlign: "center" }}>
          (Para ver el mapa, agregá tu Google Maps Static API Key en MapPreview.js)
        </Text>
      </View>
    );
  }

  return (
    <View style={{ height: 160, borderWidth: 1, borderRadius: 10, overflow: "hidden" }}>
      <Image source={{ uri: mapUrl }} style={{ width: "100%", height: "100%" }} />
    </View>
  );
}
