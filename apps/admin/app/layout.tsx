import './globals.css';
import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: '相册管理后台',
  description: '摄影师相册管理与客户选片结果',
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="zh-CN">
      <body>{children}</body>
    </html>
  );
}
