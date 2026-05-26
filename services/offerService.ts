import ApiService from "./api";

import offers from "../mock/offers.json";

class OfferService {
  resource = "/offers";

  async getOffers() {
    // FUTURA API:
    // return await ApiService.get(this.resource);

    return offers;
  }

  async getOffer(id: number) {
    // FUTURA API:
    // return await ApiService.get(`${this.resource}/${id}`);

    return offers.find(
      (offer) => offer.id === id
    );
  }
}

export default new OfferService();