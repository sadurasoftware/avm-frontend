"use client";
import { useRouter } from "next/navigation";
import { Header } from "../../components/Header";
import { Sidebar } from "../../components/Sidebar";
import { loginInfoStore } from "@/app/store/loginUserStore";

export default function DashboardLayout({ children }: { children: React.ReactNode }) {
    const token = loginInfoStore.getState()
    const router = useRouter()

    if(!token){
        router.push('/pages/sign-in')
    }

  return (
    <>
     {token && <div className="flex min-h-screen">
      <Sidebar />
      <div className="flex-1 flex flex-col">
        <Header />
        <main className="flex-1 p-6 bg-gray-100">{children}</main>
        
      </div>
    </div>}
    
    
    </>
   
  );
}
