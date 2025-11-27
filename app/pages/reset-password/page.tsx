"use client"
import { ResetPasswordForm } from "@/app/components/forms/resetPasswordForm";
import { Suspense } from "react";

export default function ForgotPassword() {
    return (
        <>
            <Suspense fallback={<div>Loading...</div>}>
                <ResetPasswordForm />
            </Suspense>
        </>
    )
}