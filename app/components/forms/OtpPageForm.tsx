'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { VerifyOtp } from '@/app/services/authService';
import axios from 'axios';
import { Label } from '@radix-ui/react-label';
import { Input } from '../ui/input';
import { Button } from '../ui/button';

export function Otp() {
  const router = useRouter();
  const [inputOtp, setInputOtp] = useState('');
  const [errMsg, setErrMsg] = useState('');
  const [successMsg, setSuccessMsg] = useState('');
  const [loading, setLoading] = useState(false);
  const { isPending, mutate } = VerifyOtp();

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    try {
      mutate(
        { otp: inputOtp },
        {
          onSuccess: (res: any) => {
            setSuccessMsg(res.message || 'Verified');
            if (res) {
              router.push('/pages/sign-in');
            }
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
        }
      );
    } catch (err: any) {
      setErrMsg(err.message || 'Verification failed');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className=" flex items-center justify-center items-center h-screen md:h-screen">
      <form className=" max-w-[400px] bg-white shadow-md rounded-lg p-8 flex flex-col md:flex-row md:flex-wrap gap-3">
        <div className="w-full ">
          <h1 className=" text-4xl text-center font-bold mb-6 text-blue-600">
            AVM Trading
          </h1>
          <h1 className="block text-2xl mb-4 text-center">OTP verification</h1>
        </div>

        <div className="w-full">
          <Label htmlFor="otp" className="text-sm font-medium">
            Enter OTP
          </Label>
          <Input
            id="otp"
            type="text"
            name="inputOtp"
            value={inputOtp}
            onChange={(e) => setInputOtp(e.target.value)}
            className="mt-1 block w-full border rounded px-2 py-1"
            placeholder="123456"
          />
        </div>
        {errMsg && <p className="text-red-500 text-xs">{errMsg}</p>}
        {successMsg && <p className="text-green-500 text-xs">{successMsg}</p>}
        <Button
          type="submit"
          disabled={loading}
          onClick={handleSubmit}
          className="bg-indigo-600 text-white py-2 px-4 rounded hover:bg-indigo-700 disabled:opacity-60"
        >
          {isPending ? 'Verifying...' : 'Verify'}
        </Button>
      </form>
    </div>
  );
}
