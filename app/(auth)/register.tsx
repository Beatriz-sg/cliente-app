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

export default function RegisterScreen() {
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
            Etapa 1 de 4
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
              <MaterialIcons name="email" size={36} color="#fff" />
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
            Verificar E-mail 💖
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
            Digite seu e-mail para continuar seu cadastro
          </Text>

          {/* EMAIL */}

          <Text
            style={{
              color: "#555",

              marginBottom: 8,

              fontWeight: "600",
            }}
          >
            E-mail
          </Text>

          <TextInput
            placeholder="Digite seu e-mail"
            placeholderTextColor="#aaa"
            keyboardType="email-address"
            autoCapitalize="none"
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
            onPress={() =>
              router.push({
                pathname: "/verificacao-codigo",
                params: {
                  tipo: "email",
                },
              })
            }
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
                Verificar E-mail
              </Text>
            </LinearGradient>
          </TouchableOpacity>

          {/* LOGIN */}

          <TouchableOpacity onPress={() => router.push("/login")}>
            <Text
              style={{
                marginTop: 22,

                textAlign: "center",

                color: "#ff69b4",

                fontWeight: "bold",
              }}
            >
              Já possui conta? Entrar
            </Text>
          </TouchableOpacity>
        </View>
      </ScrollView>
    </LinearGradient>
  );
}
