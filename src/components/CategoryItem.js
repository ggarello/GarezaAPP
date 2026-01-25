import { Pressable, Text, View } from "react-native";

export default function CategoryItem({ item, onPress }) {
  return (
    <Pressable onPress={onPress} style={{ marginRight: 10 }}>
      <View
        style={{
          paddingVertical: 10,
          paddingHorizontal: 14,
          borderWidth: 1,
          borderRadius: 999,
        }}
      >
        <Text style={{ fontSize: 14 }}>{item.title}</Text>
      </View>
    </Pressable>
  );
}
