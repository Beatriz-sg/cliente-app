import ApiService from "./api";

import stores from "../mock/stores.json";

class StoreService {
  resource = "/stores";

  async getStores() {
    // FUTURA API:
    // return await ApiService.get(this.resource);

    return stores;
  }

  async getStore(id: number) {
    // FUTURA API:
    // return await ApiService.get(`${this.resource}/${id}`);

    return stores.find(
      (store) => store.id === id
    );
  }
}

export default new StoreService();