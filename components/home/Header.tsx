import { Image, Text, TouchableOpacity, View } from "react-native";

import { MaterialIcons } from "@expo/vector-icons";

export default function Header() {
  return (
    <View
      style={{
        paddingTop: 55,

        paddingHorizontal: 18,

        backgroundColor: "#fff7fc",
      }}
    >
      {/* TOPO */}
      <View
        style={{
          flexDirection: "row",

          justifyContent: "space-between",

          alignItems: "center",
        }}
      >
        {/* ESQUERDA */}
        <View
          style={{
            flexDirection: "row",

            alignItems: "center",
          }}
        >
          <Image
            source={require("../../assets/images/logo.png")}
            style={{
              width: 42,
              height: 42,

              borderRadius: 999,
            }}
          />

          <View
            style={{
              marginLeft: 10,
            }}
          >
            <Text
              style={{
                fontSize: 12,

                color: "#999",
              }}
            >
              Entrega em
            </Text>

            <Text
              style={{
                fontSize: 15,

                fontWeight: "bold",

                color: "#333",
              }}
            >
              R. Francana, 162
            </Text>
          </View>
        </View>

        {/* DIREITA */}
        <View
          style={{
            flexDirection: "row",

            alignItems: "center",
          }}
        >
          <TouchableOpacity
            style={{
              marginRight: 14,
            }}
          >
            <MaterialIcons name="favorite" size={24} color="#ff3b30" />
          </TouchableOpacity>

          <TouchableOpacity>
            <MaterialIcons name="shopping-cart" size={24} color="#7e22ce" />
          </TouchableOpacity>
        </View>
      </View>
    </View>
  );
}
