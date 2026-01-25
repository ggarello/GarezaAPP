import { useEffect, useState } from "react";
import { ActivityIndicator, View } from "react-native";
import { useDispatch, useSelector } from "react-redux";

import AuthScreen from "../screens/AuthScreen";
import Navigator from "./Navigator";
import { setCredentials } from "../store/slices/authSlice";
import { fetchSession } from "../db";

export default function RootNavigator() {
  const dispatch = useDispatch();
  const token = useSelector((state) => state.auth.token);

  const [checkingSession, setCheckingSession] = useState(true);

  useEffect(() => {
    (async () => {
      try {
        const session = await fetchSession();
        if (session?.token && session?.localId && session?.email) {
          dispatch(
            setCredentials({
              token: session.token,
              localId: session.localId,
              email: session.email,
            })
          );
        }
      } finally {
        setCheckingSession(false);
      }
    })();
  }, [dispatch]);

  if (checkingSession) {
    return (
      <View style={{ flex: 1, alignItems: "center", justifyContent: "center" }}>
        <ActivityIndicator />
      </View>
    );
  }

  if (!token) return <AuthScreen />;
  return <Navigator />;
}
