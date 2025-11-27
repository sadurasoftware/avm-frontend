import axios from 'axios'
import { useMutation } from '@tanstack/react-query';
import { useRegisterInfoStore } from '../store/userStore';
import { loginInfoStore } from '../store/loginUserStore';

export function RegiterUser() {
  return useMutation({
    mutationFn: async (formData:any) => {
     
      const response = await axios.post(`${process.env.NEXT_PUBLIC_BASE_URL}/api/auth/signup`,
        {
            firstname: formData.firstName, 
            lastname: formData.lastName, 
            email: formData.email, 
            password: formData.password, 
            terms: formData.terms
        }
      );
      return response.data;
    },
  });
}

export function VerifyOtp() {
  const {user} = useRegisterInfoStore()
  console.log('User:',user)
  console.log("Email",user?.email)
  return useMutation({
    mutationFn: async ({ otp }: { otp: string }) => {
      
      const response = await axios.post(`${process.env.NEXT_PUBLIC_BASE_URL}/api/auth/verify-otp`,
        {
            email: user?.email,
            otp : otp
        }
      );
      return response.data;
    
    },
  });
}

export function LoginUser() {
  return useMutation({
    mutationFn: async (formData: any) => {
      const response = await axios.post(
        `${process.env.NEXT_PUBLIC_BASE_URL}/api/auth/login`,
        {
          email: formData.email,
          password: formData.password,
        }
      );
      return response.data;
    },
  });
}


export function Logout() {
  const {token} = loginInfoStore.getState()
  return useMutation({
    mutationFn: async () => {
      
      const response = await axios.post(`${process.env.NEXT_PUBLIC_BASE_URL}/api/auth/logout`,
        {},
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );
      return response.data;
    },
  });
}

export function ForgetPassword() {
  const {token} = loginInfoStore.getState()
  return useMutation({
    mutationFn: async (email:string) => {
      
      const response = await axios.post(`${process.env.NEXT_PUBLIC_BASE_URL}/api/auth/forget-password`,
        {email:email},
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );
      return response.data;
    },
  });
}

export function ResetPassword() {
  return useMutation({
    mutationFn: async ({ password, token }: { password: string; token: any }) => {
      console.log('token:',token)
     
      const response = await axios.post(`${process.env.NEXT_PUBLIC_BASE_URL}/api/auth/reset-password`,
        {
          token,
          newPassword:password
        },
        
      );
      return response.data;
    },
  });
}