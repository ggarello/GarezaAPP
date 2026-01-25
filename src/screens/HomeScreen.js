import { View, Text, Pressable } from "react-native";
import { useDispatch, useSelector } from "react-redux";
import { logout } from "../store/slices/authSlice";
import { deleteSession } from "../db";

export default function HomeScreen() {
  const dispatch = useDispatch();
  const email = useSelector((state) => state.auth.email);

  return (
    <View style={{ flex: 1, alignItems: "center", justifyContent: "center", gap: 12 }}>
      <Text>HomeScreen</Text>
      {email ? <Text>{email}</Text> : null}

      <Pressable
        onPress={async () => {
          await deleteSession();
          dispatch(logout());
        }}
        style={{ paddingVertical: 12, paddingHorizontal: 14, borderWidth: 1, borderRadius: 10 }}
      >
        <Text>Salir</Text>
      </Pressable>
    </View>
  );
}
