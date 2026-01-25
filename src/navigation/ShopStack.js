import { createNativeStackNavigator } from "@react-navigation/native-stack";
import ShopScreen from "../screens/ShopScreen";
import ProductDetailScreen from "../screens/ProductDetailScreen";

const Stack = createNativeStackNavigator();

export default function ShopStack() {
  return (
    <Stack.Navigator>
      <Stack.Screen name="Shop" component={ShopScreen} options={{ title: "Tienda" }} />
      <Stack.Screen
        name="ProductDetail"
        component={ProductDetailScreen}
        options={{ title: "Detalle" }}
      />
    </Stack.Navigator>
  );
}
