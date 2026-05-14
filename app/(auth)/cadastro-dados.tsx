import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  Image,
  ScrollView,
} from "react-native";

import { LinearGradient } from "expo-linear-gradient";

import { MaterialIcons } from "@expo/vector-icons";

import { router } from "expo-router";

export default function CadastroDadosScreen() {

  return (

    <LinearGradient
      colors={["#f8edf7", "#f2dcff"]}
      style={{
        flex: 1,
      }}
    >

      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={{
          flexGrow: 1,
          justifyContent: "center",
          paddingHorizontal: 25,
          paddingBottom: 40,
        }}
      >

        {/* LOGO */}

        <View
          style={{
            alignItems: "center",

            marginTop: 40,

            marginBottom: -25,

            zIndex: 10,
          }}
        >

          <Image
            source={require("../../assets/images/logo.png")}
            style={{
              width: 95,
              height: 95,

              borderRadius: 70,

              shadowColor: "#c45ccf",
              shadowOpacity: 0.25,
              shadowRadius: 10,

              elevation: 8,
            }}
          />

        </View>

        {/* CARD */}

        <View
          style={{
            backgroundColor: "#fff",

            borderRadius: 35,

            paddingTop: 60,
            paddingBottom: 28,
            paddingHorizontal: 28,

            shadowColor: "#c45ccf",

            shadowOpacity: 0.12,

            shadowRadius: 18,

            elevation: 12,
          }}
        >

          {/* ETAPA */}

          <Text
            style={{
              textAlign: "center",

              color: "#a855f7",

              fontWeight: "bold",

              marginBottom: 10,
            }}
          >
            Etapa 3 de 4
          </Text>

          {/* ÍCONE */}

          <View
            style={{
              width: 80,
              height: 80,

              borderRadius: 50,

              alignSelf: "center",

              justifyContent: "center",
              alignItems: "center",

              marginBottom: 22,
            }}
          >

            <LinearGradient
              colors={["#ff69b4", "#a855f7"]}
              style={{
                width: 75,
                height: 75,

                borderRadius: 50,

                justifyContent: "center",
                alignItems: "center",
              }}
            >

              <MaterialIcons
                name="person"
                size={36}
                color="#fff"
              />

            </LinearGradient>

          </View>

          {/* TÍTULO */}

          <Text
            style={{
              fontSize: 28,
              fontWeight: "bold",

              color: "#333",

              textAlign: "center",

              marginBottom: 10,
            }}
          >
            Seus Dados 💖
          </Text>

          {/* SUBTÍTULO */}

          <Text
            style={{
              textAlign: "center",

              color: "#777",

              fontSize: 15,

              lineHeight: 22,

              marginBottom: 30,
            }}
          >
            Preencha seus dados para continuar
          </Text>

          {/* NOME */}

          <Text
            style={{
              color: "#555",

              marginBottom: 8,

              fontWeight: "600",
            }}
          >
            Nome
          </Text>

          <TextInput
            placeholder="Digite seu nome"
            placeholderTextColor="#aaa"
            style={{
              backgroundColor: "#f9f3fb",

              borderRadius: 16,

              paddingHorizontal: 18,
              paddingVertical: 16,

              fontSize: 15,

              marginBottom: 20,

              borderWidth: 1,
              borderColor: "#f1d4ff",
            }}
          />

          {/* SOBRENOME */}

          <Text
            style={{
              color: "#555",

              marginBottom: 8,

              fontWeight: "600",
            }}
          >
            Sobrenome
          </Text>

          <TextInput
            placeholder="Digite seu sobrenome"
            placeholderTextColor="#aaa"
            style={{
              backgroundColor: "#f9f3fb",

              borderRadius: 16,

              paddingHorizontal: 18,
              paddingVertical: 16,

              fontSize: 15,

              marginBottom: 20,

              borderWidth: 1,
              borderColor: "#f1d4ff",
            }}
          />

          {/* CPF */}

          <Text
            style={{
              color: "#555",

              marginBottom: 8,

              fontWeight: "600",
            }}
          >
            CPF (Opcional)
          </Text>

          <TextInput
            placeholder="000.000.000-00"
            placeholderTextColor="#aaa"
            keyboardType="numeric"
            style={{
              backgroundColor: "#f9f3fb",

              borderRadius: 16,

              paddingHorizontal: 18,
              paddingVertical: 16,

              fontSize: 15,

              marginBottom: 30,

              borderWidth: 1,
              borderColor: "#f1d4ff",
            }}
          />

          {/* BOTÃO */}

          <TouchableOpacity
            onPress={() => router.push("/cadastro-senha")}
            activeOpacity={0.8}
            style={{
              borderRadius: 18,
              overflow: "hidden",
            }}
          >

            <LinearGradient
              colors={["#ff69b4", "#a855f7"]}
              start={{ x: 0, y: 0 }}
              end={{ x: 1, y: 0 }}
              style={{
                paddingVertical: 18,
                alignItems: "center",
              }}
            >

              <Text
                style={{
                  color: "#fff",

                  fontWeight: "bold",

                  fontSize: 17,
                }}
              >
                Continuar
              </Text>

            </LinearGradient>

          </TouchableOpacity>

          {/* VOLTAR */}

          <TouchableOpacity
            onPress={() => router.back()}
          >

            <Text
              style={{
                marginTop: 22,

                textAlign: "center",

                color: "#444",

                fontWeight: "bold",
              }}
            >
              Voltar
            </Text>

          </TouchableOpacity>

        </View>

      </ScrollView>

    </LinearGradient>
  );
}