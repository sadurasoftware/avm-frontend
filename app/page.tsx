"use client"
import Dashboard from "./pages/dashboard/page";
import { loginInfoStore } from "./store/loginUserStore";
import Login from "./pages/sign-in/page";
export default function Home() {
  const { token } = loginInfoStore.getState()
  
  return (

    <>      
    {token && <Dashboard/>}
    {!token && <Login/>}
    </>
  )
}