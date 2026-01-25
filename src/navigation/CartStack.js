import { createNativeStackNavigator } from "@react-navigation/native-stack";
import CartScreen from "../screens/CartScreen";
import LocationScreen from "../screens/LocationScreen";

const Stack = createNativeStackNavigator();

export default function CartStack() {
  return (
    <Stack.Navigator>
      <Stack.Screen name="Cart" component={CartScreen} options={{ title: "Carrito" }} />
      <Stack.Screen
        name="Location"
        component={LocationScreen}
        options={{ title: "Ubicación" }}
      />
    </Stack.Navigator>
  );
}
