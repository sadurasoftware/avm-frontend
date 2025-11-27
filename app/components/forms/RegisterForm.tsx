'use client';

import { Input } from '@/app/components/ui/input';
import { registerSchema } from '@/app/schemas/registerSchema';
import Link from 'next/link';
import { useState } from 'react';
import { Label } from '@radix-ui/react-label';
import { Button } from '@/app/components/ui/button';
import { Checkbox } from '@radix-ui/react-checkbox';
import z from 'zod';
import { RegiterUser } from '@/app/services/authService';
import { useRouter } from 'next/navigation';
import { useRegisterInfoStore } from '@/app/store/userStore';
import axios from 'axios';
import { EyeIcon, EyeClosedIcon } from 'lucide-react';

export function RegisterForm() {
  const router = useRouter();
  const setLoginInfo = useRegisterInfoStore((state) => state.setLoginInfo);
  const [formData, setFormData] = useState({
    firstName: '',
    lastName: '',
    email: '',
    password: '',
    confirmPassword: '',
    terms: false,
  });
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [formErrors, setFormErrors] = useState<{ [key: string]: string }>({});
  const [successMsg, setSuccessMsg] = useState('');
  const [errMsg, setErrMsg] = useState('');
  const [passwordStrength, setPasswordStrength] = useState<any>();
  const [passwordStrengthValue, setPasswordStrengthValue] = useState<any>();
  const [passwordStrengthColor, setPasswordStrengthColor] = useState('');

  const { isPending, mutate } = RegiterUser();

  const stongPasswordChecking = (password: string) => {
    let score = 0;
    if (password.length >= 8) {
      score += 10;
    }
    if (/[a-z]/.test(password)) {
      score += 10;
    }
    if (/[A-Z]/.test(password)) {
      score += 20;
    }
    if (/[0-9]/.test(password)) {
      score += 30;
    }
    if (/[!@#$%^&*]/.test(password)) {
      score += 30;
    }
    return score;
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    if (name === 'password') {
      const strengthValue = stongPasswordChecking(value);
      setPasswordStrengthValue(strengthValue);

      if (strengthValue >= 80) {
        setPasswordStrength('Strong');
        setPasswordStrengthColor('#22c55e');
      } else if (strengthValue >= 60) {
        setPasswordStrength('Good');
        setPasswordStrengthColor('#349beb');
      } else if (strengthValue >= 40) {
        setPasswordStrength('Medium');
        setPasswordStrengthColor('#facc15');
      } else {
        setPasswordStrength('Weak');
        setPasswordStrengthColor('#f87171');
      }
    }
    setFormErrors({});
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setFormErrors({});

    try {
      registerSchema.parse(formData);
      console.log(formData);
      mutate(formData, {
        onSuccess: (res: any) => {
          setSuccessMsg(res?.message || 'User Created');
          console.log('Response:', res.newUser);
          setLoginInfo(res?.newUser);
          if (res) {
            router.push(`/pages/otp`);
          }

          setErrMsg('');
        },
        onError: (err: any) => {
          if (axios.isAxiosError(err)) {
            setSuccessMsg('');
            console.log('Insde Axios Error:', err);
            setErrMsg(
              err?.response?.data?.message ||
                err?.response?.data?.errors ||
                'Error creating Permission'
            );
          }
          setSuccessMsg('');
        },
      });
    } catch (err) {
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
        console.error('Unexpected validation error', err);
      }
    }
  };

  return (
    // <SignUp fallbackRedirectUrl="/onboarding" />
    <div className=" flex items-center justify-center p-6 h-screen">
      <form className=" max-w-[400px] bg-white shadow-md rounded-lg p-8 flex flex-col md:flex-row md:flex-wrap gap-3">
        <div className="w-full ">
          <h1 className=" text-4xl text-center font-bold mb-6 text-blue-600">
            AVM Trading
          </h1>
          <h1 className="block text-2xl mb-4 text-center">Get started</h1>
        </div>
        <div className="flex flex-col md:flex-row gap-3">
          <div className="w-full md:w-1/2">
            <Label className="block text-xs font-medium mb-1">First Name</Label>
            <Input
              type="text"
              placeholder="First Name"
              name="firstName"
              onChange={handleChange}
              value={formData.firstName}
              className="placeholder:text-xs"
            />
            {formErrors.firstName && (
              <p className="text-red-500 text-xs">{formErrors.firstName}</p>
            )}
          </div>

          <div className="w-full md:w-1/2">
            <Label className="block text-xs font-medium mb-1">Last Name</Label>
            <Input
              type="text"
              onChange={handleChange}
              placeholder="Last Name"
              name="lastName"
              value={formData.lastName}
              className="placeholder:text-xs"
            />
            {formErrors.lastName && (
              <p className="text-red-500 text-xs">{formErrors.lastName}</p>
            )}
          </div>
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
            // className="w-full border placeholder:text-xs border-gray-200 bg-gray-50 rounded-md px-3 py-2 hover:border-gray-300 focus:outline-none focus:border-gray-400"
          />
          {formErrors.email && (
            <p className="text-red-500 text-xs">{formErrors.email}</p>
          )}
        </div>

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
          <div className="flex gap-2 w-full h-0.5 mt-3">
            {[0, 1, 2, 3].map((i) => (
              <div
                key={i}
                className="flex-1 rounded-sm transition-all duration-300"
                style={{
                  backgroundColor:
                    passwordStrengthValue >= (i + 1) * 20
                      ? passwordStrengthColor
                      : '#e5e7eb',
                }}
              />
            ))}
          </div>
          <Label htmlFor="password" className="text-xs font-medium text-right">
            {passwordStrength}
          </Label>
        </div>

        <div className="w-full relative">
          <Label className="block text-xs font-medium mb-1">
            Confirm Password
          </Label>
          <Input
            type={showConfirmPassword ? 'text' : 'password'}
            placeholder="Confirm Password"
            name="confirmPassword"
            value={formData.confirmPassword}
            onChange={handleChange}
            className="placeholder:text-xs pr-10"
          />
          <span
            className="absolute right-3 top-7 cursor-pointer"
            onClick={() => setShowConfirmPassword((prev) => !prev)}
          >
            {showConfirmPassword ? (
              <EyeClosedIcon className="w-5 h-5 text-gray-500" />
            ) : (
              <EyeIcon className="w-5 h-5 text-gray-500" />
            )}
          </span>
          {formErrors.confirmPassword && (
            <p className="text-red-500 text-xs">{formErrors.confirmPassword}</p>
          )}
        </div>

        <div className="flex items-start gap-2">
          <Checkbox
            id="terms"
            name="terms"
            className="w-4 h-4 border"
            checked={formData.terms}
            onCheckedChange={(checked) => {
              setFormData((formData) => ({
                ...formData,
                terms: checked === true,
              }));
            }}
          />
          <Label htmlFor="terms" className="text-sm">
            I accept the terms and conditions
          </Label>
        </div>
        {formErrors.terms && (
          <p className="text-red-500 text-xs mt-1">{formErrors.terms}</p>
        )}

        <div className="w-full flex items-end">
          <Button
            type="submit"
            className="bg-indigo-600 text-white py-2 px-4 rounded hover:bg-indigo-700 w-full cursor-pointer"
            onClick={handleSubmit}
          >
            {isPending ? 'Loading...' : 'Register'}
          </Button>
        </div>

        <div>
          {successMsg && (
            <p className="text-green font-semibold text-sm">{successMsg}</p>
          )}
          {errMsg && (
            <p className="text-green font-semibold text-sm">{errMsg}</p>
          )}
        </div>

        <div className="w-full mt-2 text-xs font-medium text-gray-500 text-center font-semibold">
          <Link href="/pages/sign-in">Already registered? Sign in here!</Link>
        </div>
      </form>
    </div>
  );
}
