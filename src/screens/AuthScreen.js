import { useState } from "react";
import { View, Text, TextInput, Pressable, ActivityIndicator } from "react-native";
import { useDispatch } from "react-redux";
import { setCredentials } from "../store/slices/authSlice";
import { insertSession } from "../db";


// 🔴 IMPORTANTE: en tu material se usa Firebase Auth con REST (Identity Toolkit).
// Acá ponés TU API KEY (del proyecto Firebase).
const FIREBASE_API_KEY = "FIREBASE_API_KEY";

export default function AuthScreen() {
  const dispatch = useDispatch();

  const [mode, setMode] = useState("login"); // "login" | "signup"
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const [error, setError] = useState(null);
  const [loading, setLoading] = useState(false);

  const isLogin = mode === "login";

  const handleAuth = async () => {
    setError(null);

    if (!email.trim() || !password.trim()) {
      setError("Completá email y contraseña.");
      return;
    }
    if (password.length < 6) {
      setError("La contraseña debe tener al menos 6 caracteres.");
      return;
    }

    setLoading(true);
    try {
      const endpoint = isLogin
        ? `https://identitytoolkit.googleapis.com/v1/accounts:signInWithPassword?key=${FIREBASE_API_KEY}`
        : `https://identitytoolkit.googleapis.com/v1/accounts:signUp?key=${FIREBASE_API_KEY}`;

      const res = await fetch(endpoint, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          email,
          password,
          returnSecureToken: true,
        }),
      });

      const data = await res.json();

      if (!res.ok) {
        const msg = data?.error?.message || "Error de autenticación";
        throw new Error(msg);
      }

      // Firebase devuelve idToken y localId
      dispatch(
        setCredentials({
          token: data.idToken,
          localId: data.localId,
          email: data.email,
        })
      );
      
      await insertSession({
        localId: data.localId,
        email: data.email,
        token: data.idToken,
      });

    } catch (e) {
      setError(e.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <View style={{ flex: 1, padding: 20, justifyContent: "center", gap: 12 }}>
      <Text style={{ fontSize: 26, fontWeight: "700" }}>
        {isLogin ? "Iniciar sesión" : "Crear cuenta"}
      </Text>

      <TextInput
        value={email}
        onChangeText={setEmail}
        placeholder="Email"
        autoCapitalize="none"
        keyboardType="email-address"
        style={{
          borderWidth: 1,
          borderRadius: 10,
          paddingHorizontal: 12,
          paddingVertical: 10,
        }}
      />

      <TextInput
        value={password}
        onChangeText={setPassword}
        placeholder="Contraseña (mínimo 6)"
        secureTextEntry
        style={{
          borderWidth: 1,
          borderRadius: 10,
          paddingHorizontal: 12,
          paddingVertical: 10,
        }}
      />

      {error ? <Text style={{ color: "red" }}>{error}</Text> : null}

      <Pressable
        onPress={handleAuth}
        disabled={loading}
        style={{
          paddingVertical: 12,
          paddingHorizontal: 14,
          borderWidth: 1,
          borderRadius: 10,
          alignSelf: "flex-start",
          opacity: loading ? 0.6 : 1,
        }}
      >
        {loading ? <ActivityIndicator /> : <Text>{isLogin ? "Entrar" : "Registrarme"}</Text>}
      </Pressable>

      <Pressable
        onPress={() => setMode(isLogin ? "signup" : "login")}
        style={{ alignSelf: "flex-start", paddingVertical: 8 }}
      >
        <Text style={{ textDecorationLine: "underline" }}>
          {isLogin ? "No tengo cuenta" : "Ya tengo cuenta"}
        </Text>
      </Pressable>
    </View>
  );
}
