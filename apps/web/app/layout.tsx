import './globals.css';
import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: '客户相册',
  description: '摄影客户相册预览与选片',
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="zh-CN">
      <body>{children}</body>
    </html>
  );
}
