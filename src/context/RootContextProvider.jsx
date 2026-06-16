"use client"
import React from "react"
import { AuthProvider } from "./AuthContext"

export default function RootContextProvider({children}){
    return(
        <AuthProvider>{children}</AuthProvider>
    );
}