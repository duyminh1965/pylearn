import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {  
  title: "Python Academy — Learn by building",
  description: "Learn Python with bite-sized lessons, quizzes, and hands-on practice."
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body>
        {children}
      </body>
    </html>
  )
}
