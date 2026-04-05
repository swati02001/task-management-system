import "./globals.css";
import { Toaster } from "react-hot-toast";

export const metadata = {
  title: "Task Manager",
  description: "Task management system"
};

export default function RootLayout({
  children
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body>
        <Toaster position="top-right" />
        {children}
      </body>
    </html>
  );
}