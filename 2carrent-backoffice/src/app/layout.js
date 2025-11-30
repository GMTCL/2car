import { AntdRegistry } from '@ant-design/nextjs-registry'
import './globals.css'

// Apply React 19 compatibility patch for antd
import '@ant-design/v5-patch-for-react-19'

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