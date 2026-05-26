import ApiService from "./api";

class AuthService {
  resource = "/auth";

  // LOGIN CLIENTE

  async loginCliente(dadosLogin: {
    email: string;

    senha: string;
  }) {
    // FUTURA API

    // return await ApiService.post(
    //   `${this.resource}/login-cliente`,
    //   dadosLogin
    // );

    // MOCK TEMPORÁRIO

    return {
      token: "token-mock",

      user: {
        id: 1,

        nome: "Beatriz",

        email: dadosLogin.email,

        tipo: "cliente",
      },
    };
  }

  // CADASTRO CLIENTE

  async cadastroCliente(
    dadosCliente: any
  ) {
    // FUTURA API

    // return await ApiService.post(
    //   `${this.resource}/cadastro-cliente`,
    //   dadosCliente
    // );

    return {
      sucesso: true,
    };
  }

  // LOGOUT

  async logout() {
    // FUTURO:
    // remover token AsyncStorage

    return true;
  }
}

export default new AuthService();