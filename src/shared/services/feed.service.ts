import { axiosInstance } from "../api";
import { getFeedUrl, getSupplierUrl } from "../api/config";
import { toFormData } from "../utils";
import { TFeed } from "./types/feed.service";

const FeedService = {
  async getPriceList() {
    const response = await axiosInstance.get<TFeed.PriceList>(getFeedUrl(``));
    return response;
  },

  async getCheckIsSuppliers() {
    const response = await axiosInstance.get<TFeed.PriceList>(
      getSupplierUrl(`/check`)
    );
    return response;
  },

  async getYourProducts(params: TFeed.SelfParams) {
    const response = await axiosInstance.get<TFeed.ResultResponseSelfProduct>(
      getFeedUrl("/self"),
      { params: params }
    );
    return response.data;
  },

  async updateOneProduct(data: TFeed.SearchProduct, id: number) {
    const response = await axiosInstance.put<TFeed.SearchProduct>(
      getFeedUrl(`/product/${id}`),
      data
    );
    return response;
  },
  
  async updateProductPhoto(productId: number, photo: File) {
    // Создаём FormData объект
    const formData = new FormData();
    formData.append("photo", photo);

    // Строим URL с ID продукта
    const url = getFeedUrl(`/product/${productId}/photo`);

    try {
      // Отправляем PUT-запрос с formData
      const response = await axiosInstance.put(url, formData, {
        headers: {
          "Content-Type": "multipart/form-data",
        },
      });

      return response.data;
    } catch (error) {
      // Обработка ошибок
      throw error;
    }
  },

  async updateAllProducts(data: TFeed.UpdateShortProduct[]) {
    const response = await axiosInstance.patch<TFeed.SearchProduct>(
      getFeedUrl("/product/short"),
      data
    );
    return response;
  },

  async deleteOneProduct(id: number) {
    const response = await axiosInstance.delete(getFeedUrl(`/product/${id}`));
    return response;
  },

  async addManyProducts(data: TFeed.SearchProduct[]) {
    const response = await axiosInstance.post<TFeed.SearchProduct[]>(
      getFeedUrl("/many/product"),
      { products: data }
    );
    return response;
  },

  async addOneProduct(data: TFeed.SearchProduct) {
    const response = await axiosInstance.post<TFeed.SearchProduct>(
      getFeedUrl("/product"),
      data
    );
    return response;
  },

  async addPriceList(data: TFeed.Create) {
    const { type, file } = data;
    const response = await axiosInstance.post<TFeed.DataTask>(
      getFeedUrl(`/file`),
      toFormData({ file }),
      { params: { type } }
    );
    return response;
  },

  async addSourcePriceList(data: TFeed.Source) {
    const response = await axiosInstance.post(getFeedUrl(`/source`), {
      type: data.type,
      source: data.source,
    });
    return response;
  },

  async getStatus(task_id: string) {
    const response = await axiosInstance.get<TFeed.DataTask>(
      getFeedUrl(`/task/status`),
      {
        params: { task_id },
      }
    );
    return response;
  },
  async getResultTask(task_id: string) {
    const response = await axiosInstance.get<TFeed.ResultResponse>(
      getFeedUrl(`/task/result`),
      {
        params: { task_id },
      }
    );
    return response;
  },
  async refreshToken() {
    const response = await axiosInstance.get<TFeed.Token>(
      getFeedUrl(`/api/token/refresh`)
    );
    return response;
  },
  async getToken() {
    const response = await axiosInstance.get<TFeed.Token>(
      getFeedUrl(`/api/token`)
    );
    return response;
  },

  async addApiPriceList(data: TFeed.CreateApi) {
    const { token, ...rest } = data;
    const response = await axiosInstance.post<TFeed.CreateApi>(
      getFeedUrl(`/api/`),
      {
        data: rest,
      },
      { headers: { "X-API-Token": token } }
    );
    return response;
  },
};

export default FeedService;
