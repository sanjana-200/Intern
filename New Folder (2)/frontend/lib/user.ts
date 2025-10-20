import api from './api';
import { User } from './auth';

export interface UpdateProfileData {
  name?: string;
  email?: string;
  bio?: string;
  avatar?: string;
}

export const userService = {
  async getProfile() {
    const response = await api.get('/user/profile');
    return response.data;
  },

  async updateProfile(data: UpdateProfileData) {
    const response = await api.put('/user/profile', data);
    return response.data;
  },
};
