// admin.service.ts
import axiosInstance from 'shared/api';
import { getAdminUrl } from 'shared/api/config';
import { TAdmin } from './types/admin.types';

const apiCall = async <T>(config: Parameters<typeof axiosInstance.request>[0]): Promise<T> => {
  try {
    const res = await axiosInstance.request<T>(config);
    return res.data;
  } catch (err) {
    console.error(`[AdminService] ${config.method || 'GET'} ${config.url} failed:`, err);
    throw err;
  }
};

const AdminService = {
  async getAllUsers( {page=1, page_size=25}: TAdmin.UserListRequest): Promise<TAdmin.UserListResponse> {
    return apiCall({
      method: 'GET',
      url: getAdminUrl('/user'),
      params: {
        page: page,
        page_size: page_size
      },
    });
  },

  async getOneUser(id: number): Promise<TAdmin.UserDetailResponse> {
    return apiCall({
      method: 'GET',
      url: getAdminUrl(`/user/${id}`),
    });
  },

  async updateOneUser(
    id: number,
     data: TAdmin.UpdateUserRequest
  ): Promise<TAdmin.UpdateUserResponse> {
    return apiCall({
      method: 'PATCH',
      url: getAdminUrl(`/user/${id}`),
      data,
    });
  },

  async checkPermissionUser(userId: number, permission: string): Promise<{ has_permission: boolean }> {
    return apiCall({
      method: 'GET',
      url: getAdminUrl(`/user/${userId}/permissions`),
      params: { permission },
    });
  },
};

export default AdminService;