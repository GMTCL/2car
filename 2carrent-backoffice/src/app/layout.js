import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import { AntdRegistry } from '@ant-design/nextjs-registry'
import { ConfigProvider } from 'antd';
import { App } from 'antd';
// Remove the old patch import
import '@ant-design/v5-patch-for-react-19';
// Add the new patch import
// import '@ant-design/compatible-v5-patch';

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata = {
  title: "2Carrent-Admin",
  description: "2Carrent-Admin",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <AntdRegistry>
        <ConfigProvider
          theme={{
            token: {
              fontFamily: "SukhumvitSet"
            }
          }}
        >
          <body className={`${geistSans.variable} ${geistMono.variable} antialiased`} >
            <App>
              {children}
            </App>
          </body>
        </ConfigProvider>
      </AntdRegistry>
    </html>
  );
}