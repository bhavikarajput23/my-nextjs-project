import "./globals.css";

export const metadata = {
  title: "AWS Next.js Test Project",
  description: "GitHub to EC2 deployment test",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}