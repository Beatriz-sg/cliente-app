import {
  View,
  Text,
  TouchableOpacity,
  ScrollView,
  Image,
} from "react-native";

import { LinearGradient } from "expo-linear-gradient";

import { MaterialIcons } from "@expo/vector-icons";

export default function PedidosScreen() {

  return (

    <LinearGradient
      colors={["#fff7fc", "#f7ecff"]}
      style={{
        flex: 1,
      }}
    >

      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={{
          paddingBottom: 120,
        }}
      >

        {/* HEADER */}

        <View
          style={{
            paddingTop: 60,
            paddingHorizontal: 22,
          }}
        >

          <Text
            style={{
              fontSize: 28,
              fontWeight: "bold",

              color: "#333",
            }}
          >
            Meus Pedidos 💖
          </Text>

          <Text
            style={{
              color: "#777",

              marginTop: 6,

              fontSize: 14,
            }}
          >
            Acompanhe seus pedidos em tempo real
          </Text>

        </View>

        {/* PEDIDOS */}

        <View
          style={{
            marginTop: 28,
            paddingHorizontal: 22,
          }}
        >

          {/* PEDIDO 1 */}

          <TouchableOpacity
            activeOpacity={0.8}
            style={{
              backgroundColor: "#fff",

              borderRadius: 28,

              padding: 18,

              marginBottom: 18,

              shadowColor: "#c45ccf",

              shadowOpacity: 0.08,

              shadowRadius: 10,

              elevation: 4,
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

              <View
                style={{
                  flexDirection: "row",

                  alignItems: "center",
                }}
              >

                <Image
                  source={{
                    uri: "https://images.unsplash.com/photo-1578985545062-69928b1d9587",
                  }}
                  style={{
                    width: 65,
                    height: 65,

                    borderRadius: 18,

                    marginRight: 14,
                  }}
                />

                <View>

                  <Text
                    style={{
                      fontSize: 17,
                      fontWeight: "bold",

                      color: "#333",
                    }}
                  >
                    Sweet Cake
                  </Text>

                  <Text
                    style={{
                      color: "#777",

                      marginTop: 4,
                    }}
                  >
                    Pedido #2458
                  </Text>

                </View>

              </View>

              <Text
                style={{
                  color: "#ff69b4",

                  fontWeight: "bold",
                }}
              >
                R$ 58,70
              </Text>

            </View>

            {/* STATUS */}

            <View
              style={{
                backgroundColor: "#fff0f7",

                paddingVertical: 10,
                paddingHorizontal: 14,

                borderRadius: 16,

                marginTop: 18,

                flexDirection: "row",

                alignItems: "center",

                alignSelf: "flex-start",
              }}
            >

              <MaterialIcons
                name="delivery-dining"
                size={22}
                color="#ff69b4"
              />

              <Text
                style={{
                  color: "#ff69b4",

                  fontWeight: "bold",

                  marginLeft: 8,
                }}
              >
                Saiu para entrega
              </Text>

            </View>

            {/* HORÁRIO */}

            <Text
              style={{
                color: "#999",

                marginTop: 16,
              }}
            >
              Hoje • 19:40
            </Text>

          </TouchableOpacity>

          {/* PEDIDO 2 */}

          <TouchableOpacity
            activeOpacity={0.8}
            style={{
              backgroundColor: "#fff",

              borderRadius: 28,

              padding: 18,

              marginBottom: 18,

              shadowColor: "#c45ccf",

              shadowOpacity: 0.08,

              shadowRadius: 10,

              elevation: 4,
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

              <View
                style={{
                  flexDirection: "row",

                  alignItems: "center",
                }}
              >

                <Image
                  source={{
                    uri: "https://images.unsplash.com/photo-1509440159596-0249088772ff",
                  }}
                  style={{
                    width: 65,
                    height: 65,

                    borderRadius: 18,

                    marginRight: 14,
                  }}
                />

                <View>

                  <Text
                    style={{
                      fontSize: 17,
                      fontWeight: "bold",

                      color: "#333",
                    }}
                  >
                    Candy Love
                  </Text>

                  <Text
                    style={{
                      color: "#777",

                      marginTop: 4,
                    }}
                  >
                    Pedido #1987
                  </Text>

                </View>

              </View>

              <Text
                style={{
                  color: "#ff69b4",

                  fontWeight: "bold",
                }}
              >
                R$ 34,90
              </Text>

            </View>

            {/* STATUS */}

            <View
              style={{
                backgroundColor: "#eefbf3",

                paddingVertical: 10,
                paddingHorizontal: 14,

                borderRadius: 16,

                marginTop: 18,

                flexDirection: "row",

                alignItems: "center",

                alignSelf: "flex-start",
              }}
            >

              <MaterialIcons
                name="check-circle"
                size={22}
                color="#22c55e"
              />

              <Text
                style={{
                  color: "#22c55e",

                  fontWeight: "bold",

                  marginLeft: 8,
                }}
              >
                Pedido entregue
              </Text>

            </View>

            {/* HORÁRIO */}

            <Text
              style={{
                color: "#999",

                marginTop: 16,
              }}
            >
              Ontem • 18:15
            </Text>

          </TouchableOpacity>

        </View>

      </ScrollView>

    </LinearGradient>
  );
}