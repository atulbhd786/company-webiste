import api from "./api";

export const getAllContacts = () => {
  return api.get("/contacts");
};
