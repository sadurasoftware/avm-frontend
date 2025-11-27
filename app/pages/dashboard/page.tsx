"use client";
import { loginInfoStore } from "@/app/store/loginUserStore";
import Reports from "./reports/page";

export default function Dashboard() {
  const token = loginInfoStore(state => state.token);
  console.log("loginInfo", token);
 
  return (
    <>
      
        <Reports/>
      
    </>

  );
}
