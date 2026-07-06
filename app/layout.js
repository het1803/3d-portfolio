import "./globals.css";

export const metadata = {
  title: "3D Spatial Architecture Portfolio",
  description:
    "An immersive low-poly abstract universe portfolio gallery built with React Three Fiber.",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body className="antialiased bg-slate-950 overflow-hidden w-full h-screen m-0 p-0">
        {children}
      </body>
    </html>
  );
}
