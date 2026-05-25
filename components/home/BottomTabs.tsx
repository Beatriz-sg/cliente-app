import {
  View,
  TouchableOpacity,
  Text,
} from "react-native";

import { MaterialIcons } from "@expo/vector-icons";

import { router } from "expo-router";

import { LinearGradient } from "expo-linear-gradient";

interface BottomTabsProps {
  itens: any[];
}

export default function BottomTabs({
  itens,
}: BottomTabsProps) {
  return (
    <LinearGradient
      colors={["#ff69b4", "#a855f7"]}
      start={{ x: 0, y: 0 }}
      end={{ x: 1, y: 0 }}
      style={{
        position: "absolute",
        bottom: 35,
        left: 20,
        right: 20,
        borderRadius: 28,
        flexDirection: "row",
        justifyContent: "space-around",
        alignItems: "center",
        paddingVertical: 16,
        shadowColor: "#c45ccf",
        shadowOpacity: 0.12,
        shadowRadius: 12,
        elevation: 10,
      }}
    >
      {/* HOME */}

      <TouchableOpacity
        style={{
          alignItems: "center",
          backgroundColor: "#fff",
          padding: 8,
          borderRadius: 18,
        }}
      >
        <MaterialIcons
          name="home"
          size={24}
          color="#a855f7"
        />
      </TouchableOpacity>

      {/* CARRINHO */}

      <TouchableOpacity
        onPress={() => router.push("/carrinho")}
        style={{
          alignItems: "center",
          position: "relative",
        }}
      >
        <MaterialIcons
          name="shopping-cart"
          size={24}
          color="#fff"
        />

        {itens.length > 0 && (
          <View
            style={{
              position: "absolute",
              top: -8,
              right: -10,
              backgroundColor: "#fff",
              width: 20,
              height: 20,
              borderRadius: 10,
              justifyContent: "center",
              alignItems: "center",
            }}
          >
            <Text
              style={{
                color: "#a855f7",
                fontSize: 11,
                fontWeight: "bold",
              }}
            >
              {itens.length}
            </Text>
          </View>
        )}
      </TouchableOpacity>

      {/* FAVORITOS */}

      <TouchableOpacity
        style={{
          alignItems: "center",
        }}
      >
        <MaterialIcons
          name="favorite-border"
          size={24}
          color="#fff"
        />
      </TouchableOpacity>

      {/* PEDIDOS */}

      <TouchableOpacity
        onPress={() => router.push("/checkout")}
        style={{
          alignItems: "center",
        }}
      >
        <MaterialIcons
          name="receipt-long"
          size={24}
          color="#fff"
        />
      </TouchableOpacity>

      {/* PERFIL */}

      <TouchableOpacity
        onPress={() => router.push("/perfil")}
        style={{
          alignItems: "center",
        }}
      >
        <MaterialIcons
          name="person-outline"
          size={24}
          color="#fff"
        />
      </TouchableOpacity>
    </LinearGradient>
  );
}