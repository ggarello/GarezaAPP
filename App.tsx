import { useEffect, useState } from "react";
import { ActivityIndicator, View, Text } from "react-native";
import { NavigationContainer } from "@react-navigation/native";
import { Provider } from "react-redux";

import { store } from "./src/store/store";
import RootNavigator from "./src/navigation/RootNavigator";
import { initDb } from "./src/db";

export default function App() {
  const [dbReady, setDbReady] = useState(false);
  const [dbError, setDbError] = useState<unknown | null>(null);

  useEffect(() => {
    (async () => {
      try {
        await initDb();
        setDbReady(true);
      } catch (e) {
        setDbError(e);
      }
    })();
  }, []);

  if (dbError) {
    return (
      <View style={{ flex: 1, alignItems: "center", justifyContent: "center", padding: 16 }}>
        <Text>Error inicializando DB</Text>
        <Text style={{ marginTop: 8, opacity: 0.8 }}>{String(dbError)}</Text>
      </View>
    );
  }

  if (!dbReady) {
    return (
      <View style={{ flex: 1, alignItems: "center", justifyContent: "center" }}>
        <ActivityIndicator />
      </View>
    );
  }

  return (
    <Provider store={store}>
      <NavigationContainer>
        <RootNavigator />
      </NavigationContainer>
    </Provider>
  );
}
