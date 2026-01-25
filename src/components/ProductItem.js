import { View, Text, Image, Pressable } from "react-native";
import { PRODUCT_IMAGES } from "../constants/images";

export default function ProductItem({ item, onPress }) {
  const imageSource = PRODUCT_IMAGES[item.categoryId] ?? PRODUCT_IMAGES.c1;

  return (
    <Pressable onPress={onPress} style={{ padding: 12 }}>
      <View style={{ borderWidth: 1, borderRadius: 10, overflow: "hidden" }}>
        <Image
          source={imageSource}
          style={{ width: "100%", height: 160 }}
          resizeMode="cover"
        />

        <View style={{ padding: 12, gap: 6 }}>
          <Text style={{ fontSize: 16, fontWeight: "600" }}>{item.title}</Text>
          <Text style={{ fontSize: 14 }}>${item.price}</Text>

          {!!item.description && (
            <Text numberOfLines={2} style={{ fontSize: 12, opacity: 0.8 }}>
              {item.description}
            </Text>
          )}
        </View>
      </View>
    </Pressable>
  );
}
