'use client';
import { Button } from '@/app/components/ui/button';
import { Input } from '@/app/components/ui/input';
import { loginSchema } from '@/app/schemas/loginSchme';
import { LoginUser } from '@/app/services/authService';
import { loginInfoStore } from '@/app/store/loginUserStore';
import { Label } from '@radix-ui/react-label';
import axios from 'axios';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { useState } from 'react';
import z from 'zod';
import { EyeIcon, EyeClosedIcon } from 'lucide-react';

export function LoginForm() {
  const router = useRouter();
  const setLoginInfo = loginInfoStore((state) => state.setLoginInfo);
  const [formData, setFormData] = useState({
    email: '',
    password: '',
  });
  const [formErrors, setFormErrors] = useState<{ [key: string]: string }>({});
  const [errorMsg, setErrorMsg] = useState('');
  const [showPassword, setShowPassword] = useState(false);

  const { isPending, mutate } = LoginUser();

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setFormData((prev) => {
      return {
        ...prev,
        [name]: value,
      };
    });
    setErrorMsg('');
    setFormErrors({});
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    try {
      loginSchema.parse(formData);
      mutate(formData, {
        onSuccess: (res: any) => {
          setLoginInfo(res?.token, res?.user);

          setErrorMsg('');
          if (res?.token) {
            router.push('/pages/dashboard');
          } else {
            router.push('/pages/sign-in');
          }
        },
        onError: (err: any) => {
          if (axios.isAxiosError(err)) {
            setErrorMsg(
              err?.response?.data?.message ||
                err?.response?.data?.errors ||
                'Error creating Permission'
            );
          }
        },
      });
    } catch (err: any) {
      if (err instanceof z.ZodError) {
        const errors: Record<string, string> = {};
        err.issues.forEach((issue) => {
          const key = String(issue.path[0] ?? '');
          if (key && !errors[key]) {
            errors[key] = issue.message;
          }
        });
        setFormErrors(errors);
      } else {
        setErrorMsg(err.message);
      }
    }
  };

  return (
    <>
      <div className=" flex items-center justify-center items-center h-screen md:h-screen">
        <form className=" max-w-[400px] bg-white shadow-md rounded-lg p-8 flex flex-col md:flex-row md:flex-wrap gap-3">
          <div className="w-full ">
            <h1 className=" text-4xl text-center font-bold mb-6 text-blue-600">
              AVM Trading
            </h1>
            <h1 className="block text-2xl  mb-4 text-center">Login</h1>
          </div>

          <div className="w-full">
            <Label className="block text-xs font-medium mb-1">Email</Label>
            <Input
              type="email"
              placeholder="Email"
              name="email"
              value={formData.email}
              onChange={handleChange}
              className="placeholder:text-xs"
            />
          </div>
          {formErrors.email && (
            <p className="text-red-500 text-xs">{formErrors.email}</p>
          )}
          {/* Password */}
          <div className="w-full relative">
            <Label className="block text-xs font-medium mb-1">Password</Label>
            <Input
              type={showPassword ? 'text' : 'password'}
              placeholder="Password"
              name="password"
              value={formData.password}
              onChange={handleChange}
              className="placeholder:text-xs pr-10"
            />
            <span
              className="absolute right-3 top-7 cursor-pointer"
              onClick={() => setShowPassword((prev) => !prev)}
            >
              {showPassword ? (
                <EyeClosedIcon className="w-5 h-5 text-gray-500" />
              ) : (
                <EyeIcon className="w-5 h-5 text-gray-500" />
              )}
            </span>
            {formErrors.password && (
              <p className="text-red-500 text-xs">{formErrors.password}</p>
            )}
          </div>
          <div className="w-full flex items-end">
            <Button
              onClick={handleSubmit}
              className="bg-indigo-600 text-white py-2 px-4 rounded hover:bg-indigo-700 w-full cursor-pointer"
            >
              {isPending ? 'Loggin in...' : 'Login'}
            </Button>
          </div>

          <div>
            {errorMsg && <p className="text-red-500 text-xs">{errorMsg}</p>}
          </div>

          <div className="w-full flex justify-between mb-4">
            <div>
              <Link
                href="/pages/sign-up"
                className="hover:underline text-xs text-gray-500 font-semibold"
              >
                New Account? Signup
              </Link>
            </div>
            <div>
              <Link
                href="/pages/forgot-password"
                className="hover:underline text-xs  text-gray-500 font-semibold"
              >
                Forgot Password?
              </Link>
            </div>
          </div>
        </form>
      </div>
    </>
  );
}
