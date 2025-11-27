import axios from 'axios'
import {  useQuery } from '@tanstack/react-query';
import { loginInfoStore } from '../store/loginUserStore';

export function GetProducts(searchData:any) {
  const { token } = loginInfoStore.getState();
  return useQuery({
    queryKey: ['products', searchData.pageno, searchData.search, searchData.limit, searchData.code, searchData.categoryId, searchData.priceMin, searchData.priceMax, searchData.stockMin, searchData.discountType, searchData.taxType],
    queryFn: async () => {
      try {
        const response = await axios.get(`${process.env.NEXT_PUBLIC_BASE_URL}/products/getProducts?page=1&limit=5&search=4 " Lakshmi &code=P002&categoryId=2&priceMin=8.80&priceMax=20&stockMin=50&discountType=percent&taxType=value`, {
          headers: {
            Authorization: `Bearer ${token}`,
          }
        });
        return response.data;
      } catch (err: any) {
        return err
      }
    },
  });
}