import { api } from "../api/Axios";

const getUserByEmail = async (email) => {
  const result = await api.get(`/user/userByEmail?email=${email}`);
  return result;
};

const getAllUsers = async () => {
  const result = await api.get(`/user/users`);
  return result;
};

const getUserPofile = async () => {
  const result = await api.get(`/user/profile`);
  return result;
};

const editUserPofile = async (editProfileData) => {
  const result = await api.put(
    `/user/profile/id=${editProfileData.id}`,
    editProfileData,
  );
  return result;
};

const getUserAddresses = async () => {
  const result = await api.get(`/user/addresses`);
  return result;
};

const deleteAddress = async (id) => {
  const result = await api.delete(`/user/addresses?id=${id}`);
  return result;
};

const addAddress = async (addAddress) => {
  const result = await api.post(`/user/addresses`, addAddress);
  return result;
};
const editAddress = async (editAddress, id) => {
  const result = await api.put(`/user/addresses?id=${id}`, editAddress);
  return result;
};

const getAddressById = async (id) => {
  const result = await api.get(`/user/address?id=${id}`);
  return result;
};
export const UserService = {
  getUserByEmail,
  getAllUsers,
  getUserPofile,
  editUserPofile,
  getUserAddresses,
  addAddress,
  deleteAddress,
  getAddressById,
  editAddress,
};
