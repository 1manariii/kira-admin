export namespace TFeed {
  export type TypeFile = "XML" | "XLS";
  export type TypeSource = "EMAIL" | "URL";

  export type UpdateShortProduct = {
    id: number;
    stock_available: string;
    price: string;
    currency_id: string;
  };

  export type PriceList = {
    id: number;
    type: string;
    created_at: string;
    files: DataFile[];
  };
  export type ResultResponseSelfProduct = {
    count: number;
    num_pages: number;
    results: SelfProduct[];
  };
  export type SelfProduct = {
    id: number;
    name: string;
    media_urls: string[];
    article: string;
    description: string;
    weight: number;
    height: number;
    width: number;
    depth: number;
    stock_available: string;
    stock_quantity: string;
    transit_quantity: string;
    price: string;
    currency_id: string;
    manufacturer: string;
  };

  export type SearchProduct = {
    id?: number;
    name: string;
    article?: string;
    description?: string;
    price?: string;
    currency?: string;
    stock_available?: string;
    stock_quantity?: string;
    transit_quantity?: string;
    photo_url?: string;
    manufacturer?: string;
    weight?: number;
    height?: number;
    width?: number;
    depth?: number;
  };

  export type SelfParams = {
    page?: number;
    page_size?: number;
    search?: string;
    order_by?: 'price' | '-price' | 'updated_at' | '-updated_at' | 'stock_available' | '-stock_available';
  };

  export type DataFile = {
    status: string;
    file: string;
    errors: Error;
    updated_at: string;
  };
  export type Create = {
    type: TypeFile;
    file: File;
  };

  export type Source = {
    type: TypeSource;
    source: string;
  };

  export type DataTask = {
    task_id: string;
    status: string;
  };

  export type Error = { [key: string]: string[] | string };

  export type ResultResponse = Omit<DataFile, "status"> & {
    id: number;
    feed_id: number;
    type: string;
  };

  export type Token = {
    token: string;
  };

  export type Product = {
    name: string;
    article: string;
    price: string;
    currency: string;
    stock_available: string;
    stock_quantity: string;
    transit_quantity: string;
    manufacturer: string;
    weight: number;
    height: number;
    width: number;
    depth: number;
  };

  export type CreateApi = Token & {
    products: Product[];
  };
}
