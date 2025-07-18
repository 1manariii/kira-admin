export interface IPaginate {
  page?: number;
  page_size?: number;
}

export type AxiosError = string;

export interface IPaginateResponse {
  count: number;
  next: string;
  previous: string;
}

export namespace TCommon {
  export type Response<T> = IPaginateResponse & {
    results: T[];
    num_pages?: number;
  };

  export type TOption = {
    label?: string;
    flag?: string;
    help?: string;
    value: string | number;
  };

  export type TOptionOther = {
    id: string | number;
    name: string;
  };

  export interface IError {
    detail: {
      code: string;
      error_fields: string | null | string[];
      reason: string;
    };
    code: string;
  }

  export type Paginate = {
    page?: number;
    page_size?: number;
  };
}
