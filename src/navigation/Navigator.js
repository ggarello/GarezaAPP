import { createBottomTabNavigator } from "@react-navigation/bottom-tabs";
import HomeScreen from "../screens/HomeScreen";
import OrdersScreen from "../screens/OrdersScreen";
import ShopStack from "./ShopStack";
import CartStack from "./CartStack";

const Tab = createBottomTabNavigator();

export default function Navigator() {
  return (
    <Tab.Navigator screenOptions={{ headerShown: false }}>
      <Tab.Screen name="HomeTab" component={HomeScreen} options={{ title: "Home" }} />
      <Tab.Screen name="ShopTab" component={ShopStack} options={{ title: "Tienda" }} />
      <Tab.Screen name="CartTab" component={CartStack} options={{ title: "Carrito" }} />
      <Tab.Screen name="OrdersTab" component={OrdersScreen} options={{ title: "Órdenes" }} />
    </Tab.Navigator>
  );
}
