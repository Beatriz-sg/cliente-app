import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  ScrollView,
  Image,
} from "react-native";

import { useState, useRef } from "react";

import { LinearGradient } from "expo-linear-gradient";

import { MaterialIcons } from "@expo/vector-icons";

import { router } from "expo-router";

import { useCart } from "../../context/CartContext";

export default function HomeScreen() {
  const { itens, addItem } = useCart();

  const [categoriaSelecionada, setCategoriaSelecionada] = useState("Todos");

  const [busca, setBusca] = useState("");

  const scrollRef = useRef(null);

  const categorias = [
    "Todos",
    "Bolos",
    "Cupcakes",
    "Chocolates",
    "Donuts",
    "Cookies",
    "Bebidas",
  ];

  const produtos = [
    {
      id: 1,
      nome: "Bolo Red Velvet",
      categoria: "Bolos",
      preco: 24.9,
      imagem: "https://images.unsplash.com/photo-1578985545062-69928b1d9587",
    },

    {
      id: 2,
      nome: "Cupcake Morango",
      categoria: "Cupcakes",
      preco: 14.9,
      imagem: "https://images.unsplash.com/photo-1486427944299-d1955d23e34d",
    },

    {
      id: 3,
      nome: "Chocolate Gourmet",
      categoria: "Chocolates",
      preco: 18.9,
      imagem: "https://images.unsplash.com/photo-1549007994-cb92caebd54b",
    },

    {
      id: 4,
      nome: "Donut Chocolate",
      categoria: "Donuts",
      preco: 12.9,
      imagem: "https://images.unsplash.com/photo-1509440159596-0249088772ff",
    },

    {
      id: 5,
      nome: "Cookie Nutella",
      categoria: "Cookies",
      preco: 10.9,
      imagem: "https://images.unsplash.com/photo-1499636136210-6f4ee915583e",
    },

    {
      id: 6,
      nome: "Milk Shake",
      categoria: "Bebidas",
      preco: 19.9,
      imagem: "https://images.unsplash.com/photo-1579954115563-e72bf1381629",
    },
  ];

  const produtosFiltrados = produtos.filter((produto) => {
    const buscaLower = busca.toLowerCase();

    const matchBusca =
      produto.nome.toLowerCase().includes(buscaLower) ||
      produto.categoria.toLowerCase().includes(buscaLower);

    const matchCategoria =
      categoriaSelecionada === "Todos" ||
      produto.categoria === categoriaSelecionada;

    return matchBusca && matchCategoria;
  });

  function adicionarCarrinho(produto) {
    addItem(produto);
  }

  return (
    <LinearGradient
      colors={["#fff7fc", "#f7ecff"]}
      style={{
        flex: 1,
      }}
    >
      <ScrollView
        ref={scrollRef}
        showsVerticalScrollIndicator={false}
        contentContainerStyle={{
          paddingBottom: 140,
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
              color: "#999",
              fontSize: 14,
            }}
          >
            Bem-vinda 💖
          </Text>

          <View
            style={{
              flexDirection: "row",

              alignItems: "center",

              marginTop: 6,
            }}
          >
            <Image
              source={require("../../assets/images/logo.png")}
              style={{
                width: 42,
                height: 42,

                borderRadius: 50,

                marginRight: 10,
              }}
            />

            <Text
              style={{
                fontSize: 28,
                fontWeight: "bold",

                color: "#333",
              }}
            >
              Docelivery
            </Text>
          </View>
        </View>

        {/* BUSCA */}

        <View
          style={{
            marginTop: 22,
            paddingHorizontal: 22,
          }}
        >
          <View
            style={{
              backgroundColor: "#fff",

              borderRadius: 18,

              flexDirection: "row",

              alignItems: "center",

              paddingHorizontal: 16,

              height: 58,

              shadowColor: "#c45ccf",

              shadowOpacity: 0.08,

              shadowRadius: 10,

              elevation: 5,
            }}
          >
            <MaterialIcons name="search" size={24} color="#999" />

            <TextInput
              value={busca}
              onChangeText={setBusca}
              placeholder="Buscar bolos, donuts..."
              placeholderTextColor="#999"
              style={{
                flex: 1,

                marginLeft: 10,

                fontSize: 14,

                color: "#333",
              }}
            />
          </View>
        </View>

        {/* BANNER */}

        <View
          style={{
            marginTop: 22,
            paddingHorizontal: 22,
          }}
        >
          <LinearGradient
            colors={["#ff69b4", "#a855f7"]}
            start={{ x: 0, y: 0 }}
            end={{ x: 1, y: 0 }}
            style={{
              borderRadius: 24,

              padding: 18,
            }}
          >
            <Text
              style={{
                color: "#fff",

                fontSize: 20,

                fontWeight: "bold",

                width: "65%",
              }}
            >
              Doces incríveis para você 💖
            </Text>

            <Text
              style={{
                color: "#fdf4ff",

                marginTop: 8,

                width: "70%",

                fontSize: 13,

                lineHeight: 20,
              }}
            >
              Peça agora sua sobremesa favorita
            </Text>

            <TouchableOpacity
              onPress={() => {
                scrollRef.current?.scrollTo({
                  y: 950,
                  animated: true,
                });
              }}
              activeOpacity={0.8}
              style={{
                backgroundColor: "#fff",

                alignSelf: "flex-start",

                marginTop: 14,

                paddingHorizontal: 16,
                paddingVertical: 10,

                borderRadius: 14,
              }}
            >
              <Text
                style={{
                  color: "#a855f7",

                  fontWeight: "bold",
                }}
              >
                Pedir Agora
              </Text>
            </TouchableOpacity>
          </LinearGradient>
        </View>

        {/* CATEGORIAS */}

        <View
          style={{
            marginTop: 30,
          }}
        >
          <Text
            style={{
              fontSize: 20,
              fontWeight: "bold",

              color: "#333",

              paddingHorizontal: 22,

              marginBottom: 18,
            }}
          >
            Categorias
          </Text>

          <ScrollView
            horizontal
            showsHorizontalScrollIndicator={false}
            contentContainerStyle={{
              paddingHorizontal: 18,
            }}
          >
            {categorias.map((categoria) => (
              <TouchableOpacity
                key={categoria}
                onPress={() => setCategoriaSelecionada(categoria)}
                activeOpacity={0.8}
                style={{
                  backgroundColor:
                    categoriaSelecionada === categoria ? "#a855f7" : "#fff",

                  paddingHorizontal: 18,
                  paddingVertical: 14,

                  borderRadius: 18,

                  marginHorizontal: 4,

                  shadowColor: "#c45ccf",

                  shadowOpacity: 0.08,

                  shadowRadius: 10,

                  elevation: 4,
                }}
              >
                <Text
                  style={{
                    color: categoriaSelecionada === categoria ? "#fff" : "#555",

                    fontWeight: "600",
                  }}
                >
                  {categoria}
                </Text>
              </TouchableOpacity>
            ))}
          </ScrollView>
        </View>

        {/* MAIS PEDIDOS */}

        <View
          style={{
            marginTop: 32,
          }}
        >
          <Text
            style={{
              fontSize: 20,
              fontWeight: "bold",

              color: "#333",

              paddingHorizontal: 22,

              marginBottom: 18,
            }}
          >
            Mais pedidos 🔥
          </Text>

          <ScrollView
            horizontal
            showsHorizontalScrollIndicator={false}
            contentContainerStyle={{
              paddingLeft: 22,
            }}
          >
            {produtosFiltrados.map((produto) => (
              <View
                key={produto.id}
                style={{
                  width: 190,

                  backgroundColor: "#fff",

                  borderRadius: 24,

                  padding: 14,

                  marginRight: 16,

                  shadowColor: "#c45ccf",

                  shadowOpacity: 0.08,

                  shadowRadius: 10,

                  elevation: 4,
                }}
              >
                <Image
                  source={{
                    uri: produto.imagem,
                  }}
                  style={{
                    width: "100%",
                    height: 130,

                    borderRadius: 18,
                  }}
                />

                <Text
                  style={{
                    marginTop: 12,

                    fontWeight: "bold",

                    color: "#333",

                    fontSize: 17,
                  }}
                >
                  {produto.nome}
                </Text>

                <Text
                  style={{
                    color: "#777",

                    marginTop: 4,
                  }}
                >
                  {produto.categoria}
                </Text>

                <View
                  style={{
                    flexDirection: "row",

                    justifyContent: "space-between",

                    alignItems: "center",

                    marginTop: 12,
                  }}
                >
                  <Text
                    style={{
                      color: "#ff69b4",

                      fontWeight: "bold",

                      fontSize: 17,
                    }}
                  >
                    R$ {produto.preco.toFixed(2)}
                  </Text>

                  <TouchableOpacity
                    onPress={() => adicionarCarrinho(produto)}
                    activeOpacity={0.8}
                    style={{
                      backgroundColor: "#a855f7",

                      width: 42,
                      height: 42,

                      borderRadius: 14,

                      justifyContent: "center",
                      alignItems: "center",
                    }}
                  >
                    <MaterialIcons name="add" size={24} color="#fff" />
                  </TouchableOpacity>
                </View>
              </View>
            ))}
          </ScrollView>
        </View>

        {/* CONFEITARIAS */}

        <View
          style={{
            marginTop: 32,
            paddingHorizontal: 22,
          }}
        >
          <Text
            style={{
              fontSize: 20,
              fontWeight: "bold",

              color: "#333",

              marginBottom: 18,
            }}
          >
            Confeitarias 🍓
          </Text>

          {/* LOJA 1 */}

          <TouchableOpacity
            onPress={() =>
              router.push({
                pathname: "/loja",

                params: {
                  loja: "Sweet Cake",
                },
              })
            }
            activeOpacity={0.8}
            style={{
              backgroundColor: "#fff",

              borderRadius: 24,

              marginBottom: 18,

              overflow: "hidden",

              shadowColor: "#c45ccf",

              shadowOpacity: 0.08,

              shadowRadius: 10,

              elevation: 4,
            }}
          >
            <Image
              source={{
                uri: "https://images.unsplash.com/photo-1551024601-bec78aea704b",
              }}
              style={{
                width: "100%",
                height: 180,
              }}
            />

            <View
              style={{
                padding: 16,
              }}
            >
              <Text
                style={{
                  fontSize: 19,
                  fontWeight: "bold",

                  color: "#333",
                }}
              >
                Sweet Cake
              </Text>

              <Text
                style={{
                  color: "#777",

                  marginTop: 6,
                }}
              >
                Bolos • Cupcakes • Doces Gourmet
              </Text>
            </View>
          </TouchableOpacity>

          {/* LOJA 2 */}

          <TouchableOpacity
            onPress={() =>
              router.push({
                pathname: "/loja",

                params: {
                  loja: "Candy Love",
                },
              })
            }
            activeOpacity={0.8}
            style={{
              backgroundColor: "#fff",

              borderRadius: 24,

              marginBottom: 18,

              overflow: "hidden",

              shadowColor: "#c45ccf",

              shadowOpacity: 0.08,

              shadowRadius: 10,

              elevation: 4,
            }}
          >
            <Image
              source={{
                uri: "https://images.unsplash.com/photo-1519869325930-281384150729",
              }}
              style={{
                width: "100%",
                height: 180,
              }}
            />

            <View
              style={{
                padding: 16,
              }}
            >
              <Text
                style={{
                  fontSize: 19,
                  fontWeight: "bold",

                  color: "#333",
                }}
              >
                Candy Love
              </Text>

              <Text
                style={{
                  color: "#777",

                  marginTop: 6,
                }}
              >
                Chocolates • Cookies • Milk Shake
              </Text>
            </View>
          </TouchableOpacity>
        </View>
      </ScrollView>

      {/* MENU INFERIOR */}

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
          <MaterialIcons name="home" size={24} color="#a855f7" />
        </TouchableOpacity>

        {/* CARRINHO */}

        <TouchableOpacity
          onPress={() => router.push("/carrinho")}
          style={{
            alignItems: "center",

            position: "relative",
          }}
        >
          <MaterialIcons name="shopping-cart" size={24} color="#fff" />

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
          <MaterialIcons name="favorite-border" size={24} color="#fff" />
        </TouchableOpacity>

        {/* PEDIDOS */}

        <TouchableOpacity
          onPress={() => router.push("/checkout")}
          style={{
            alignItems: "center",
          }}
        >
          <MaterialIcons name="receipt-long" size={24} color="#fff" />
        </TouchableOpacity>

        {/* PERFIL */}

        <TouchableOpacity
          onPress={() => router.push("/perfil")}
          style={{
            alignItems: "center",
          }}
        >
          <MaterialIcons name="person-outline" size={24} color="#fff" />
        </TouchableOpacity>
      </LinearGradient>
    </LinearGradient>
  );
}
