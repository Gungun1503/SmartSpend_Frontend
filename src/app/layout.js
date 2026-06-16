import "./globals.css";
import RootContextProvider from "@/context/RootContextProvider";
import { Toaster } from "react-hot-toast";

export const metadata = {
  title: "Ai Expense Sender",
  description: "This App helps to manage your expense and use AI also...",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>
        <RootContextProvider>
          {/* <Toaster position="top-right"> */}
            {children}
            <Toaster position="top-center"/>
          {/* </Toaster> */}
        </RootContextProvider>
      </body>
    </html>
  );
}
