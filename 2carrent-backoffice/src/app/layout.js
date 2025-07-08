// 'use client'

// import { App as AntdApp } from 'antd'
// import { Inter } from 'next/font/google'
// import './globals.css'

import { AntdRegistry } from '@ant-design/nextjs-registry'
import './globals.css'

// Apply React 19 compatibility patch
if (typeof window !== 'undefined') {
  try {
    require('@ant-design/v5-patch-for-react-19');
  } catch (error) {
    console.warn('Antd React 19 patch not available:', error.message);
  }
}

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>
        <AntdRegistry>
          {children}
        </AntdRegistry>
      </body>
    </html>
  )
}