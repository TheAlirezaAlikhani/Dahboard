import React from "react";
import { Navbar } from "@/components/Navbar1"
import { AppSidebar } from "@/components/app-sidebar";

import {
  SidebarInset,
  SidebarProvider,

} from "@/components/ui/sidebar";

import NextTopLoader from "nextjs-toploader";

export default function DashboardLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (

    <>
    
    <NextTopLoader showSpinner= {false}/>
      <SidebarProvider>
        <AppSidebar />
        <SidebarInset>
      


          
          <Navbar/>
          {children}      
        </SidebarInset>
      </SidebarProvider>



    </>
  );
}
