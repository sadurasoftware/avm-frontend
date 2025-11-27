import axios from 'axios'
import { useMutation, useQuery } from '@tanstack/react-query';
import { loginInfoStore } from '../store/loginUserStore';

export function GetCategories(pageno: number, search: string, limit: number) {
  const { token } = loginInfoStore.getState();
  return useQuery({
    queryKey: ['categories', pageno, search, limit],
    queryFn: async () => {
      try {
        console.log("Backend url:", process.env.BASE_URL);
        const response = await axios.get(`${process.env.NEXT_PUBLIC_BASE_URL}/api/category/getCategories?page=${pageno}&limit=${limit}&search=${search}`, {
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

export function CreateCategory() {
  const { token } = loginInfoStore.getState()
  return useMutation({
    mutationFn: async (formData: any) => {
      console.log('Form Daata', formData)
      const response = await axios.post(
        `${process.env.NEXT_PUBLIC_BASE_URL}/api/category/create`,
        {
          name: formData.categoryName,
          code: formData.code,
        },
        {
          headers: {
            Authorization: `Bearer ${token}`,
            'Content-Type': 'application/json',
          },
        }
      );
      return response.data;
    },
  });
}

export function UpdateCategory() {
  const { token } = loginInfoStore.getState()
  return useMutation({
    mutationFn: async (formData: any) => {
      console.log('Form Daata', formData)
      const response = await axios.put(
        `${process.env.NEXT_PUBLIC_BASE_URL}/api/category/update/${formData.categoryId}`,
        {
          name: formData.categoryName,
          code: formData.code,
        },
        {
          headers: {
            Authorization: `Bearer ${token}`,
            'Content-Type': 'application/json',
          },
        }
      );
      return response.data;
    },
  });
}

export function DeleteCategory() {
  const { token } = loginInfoStore.getState()
  return useMutation({
    mutationFn: async (id: any) => {
      console.log('Form Daata', id)
      const response = await axios.delete(
        `${process.env.NEXT_PUBLIC_BASE_URL}/api/category/delete/${id}`,
        {
          headers: {
            Authorization: `Bearer ${token}`,
            'Content-Type': 'application/json',
          },
        }
      );
      return response.data;
    },
  });
}