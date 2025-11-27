import { Label } from '@radix-ui/react-label';
import React, { useState } from 'react';
import { Input } from '../ui/input';
import { Button } from '../ui/button';
import { ForgetPassword } from '../../services/authService';
import { forgotSchema } from '@/app/schemas/ForgotSchema';
import z from 'zod';
import axios from 'axios';

export function ForgotPasswordForm() {
  const [email, setEmail] = useState('');
  const [successMsg, setSuccessMsg] = useState('');
  const [errorMsg, setErrorMsg] = useState('');
  const [formErrors, setFormErrors] = useState<{ [key: string]: string }>({});
  const { isPending, error, isError, mutate } = ForgetPassword();

  if (isError) {
    setErrorMsg(error?.message || 'Error while processing forgot password');
  }

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    try {
      forgotSchema.parse({ email });
      mutate(email, {
        onSuccess: (res: any) => {
          setSuccessMsg(res.message);
          setEmail('');
        },
        onError: (err: any) => {
          if (axios.isAxiosError(err)) {
            setSuccessMsg('');
            console.log('Insde Axios Error:', err);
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
        setErrorMsg('Unexpected validation error');
      }
    }
  };

  return (
    <div className=" flex items-center justify-center items-center h-screen md:h-screen">
      <form className=" max-w-[400px] bg-white shadow-md rounded-lg p-8 flex flex-col md:flex-row md:flex-wrap gap-3">
        <div className="w-full ">
          <h1 className=" text-4xl text-center font-bold mb-6 text-blue-600">
            AVM Trading
          </h1>
          <h1 className="block text-2xl mb-4 text-center">Forgot Password</h1>
        </div>

        <div className="w-full">
          <Label className="block text-xs font-medium mb-1">Email</Label>
          <Input
            type="email"
            placeholder="Enter email to reset password"
            name="email"
            value={email}
            onChange={(e) => {
              setEmail(e.target.value);
              setFormErrors({ email: '' });
              setErrorMsg('');
              setSuccessMsg('');
            }}
            className="placeholder:text-xs"
          />
        </div>
        {formErrors.email && (
          <p className="text-red-500 text-xs">{formErrors.email}</p>
        )}
        <div className="w-full flex items-end">
          <Button
            onClick={handleSubmit}
            className="bg-indigo-600 text-white py-2 px-4 rounded hover:bg-indigo-700 w-full"
          >
            {isPending ? 'Submitting...' : 'Submit'}
          </Button>
        </div>

        <div>
          {errorMsg && <p className="text-red-500 text-xs">{errorMsg}</p>}
          {successMsg && <p className="text-green-500 text-xs">{successMsg}</p>}
        </div>
      </form>
    </div>
  );
}
