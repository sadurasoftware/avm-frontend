import { Label } from '@radix-ui/react-label';
import { useState } from 'react';
import { Input } from '../ui/input';
import { Button } from '../ui/button';
import { ResetPassword } from '@/app/services/authService';
import { resetSchema } from '@/app/schemas/resetSchema';
import z from 'zod';
import { useSearchParams } from 'next/navigation';
import { useRouter } from 'next/navigation';
import axios from 'axios';
import { EyeIcon, EyeClosedIcon } from 'lucide-react';

export function ResetPasswordForm() {
  const searchParams = useSearchParams();
  const token = searchParams.get('token') as string;
  // const token = useParams()
  const router = useRouter();
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [successMsg, setSuccessMsg] = useState('');
  const [errorMsg, setErrorMsg] = useState('');
  const [formErrors, setFormErrors] = useState<{ [key: string]: string }>({});
  const { mutate, isPending } = ResetPassword();
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    try {
      resetSchema.parse({ password, confirmPassword });
      mutate(
        {
          token,
          password,
        },
        {
          onSuccess: (res: any) => {
            setSuccessMsg(
              res?.message + ' Login now' ||
                'Password reset link sent successfully'
            );
            setPassword('');
            setConfirmPassword('');
            if (res && token) {
              setTimeout(() => {
                router.push('/pages/sign-in');
              }, 3000);
            }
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
        }
      );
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
          <h1 className="block text-2xl mb-4 text-center">Reset Password</h1>
        </div>

        <div className="w-full relative">
          <Label className="block text-xs font-medium mb-1">Password</Label>
          <Input
            type={showPassword ? 'text' : 'password'}
            placeholder="new password"
            name="password"
            value={password}
            onChange={(e) => {
              setPassword(e.target.value);
              setFormErrors({ email: '' });
              setErrorMsg('');
              setSuccessMsg('');
            }}
            className="placeholder:text-xs"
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

        <div className="w-full relative">
          <Label className="block text-xs font-medium mb-1">
            Confirm Password
          </Label>
          <Input
            type={showConfirmPassword ? 'text' : 'password'}
            placeholder="confirm password"
            name="confirmPassword"
            value={confirmPassword}
            onChange={(e) => {
              setConfirmPassword(e.target.value);
              setFormErrors({ email: '' });
              setErrorMsg('');
              setSuccessMsg('');
            }}
            className="placeholder:text-xs"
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

        <div className="w-full flex items-end">
          <Button
            onClick={handleSubmit}
            className="bg-indigo-600 text-white py-2 px-4 rounded hover:bg-indigo-700 w-full"
          >
            {isPending ? 'Submitting...' : 'Submit'}
          </Button>
        </div>

        <div>
          {successMsg && <p className="text-green-500 text-xs">{successMsg}</p>}
          {errorMsg && <p className="text-red-500 text-xs">{errorMsg}</p>}
        </div>
      </form>
    </div>
  );
}
