import type { Metadata } from 'next';
import React from 'react';
import './globals.css';

export const metadata: Metadata = {
  title: '程序猿小白CodeBai · Portfolio',
  description: '程序猿小白CodeBai 的个人作品集，展示精选项目与联系方式。',
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="zh-CN">
      <body>{children}</body>
    </html>
  );
}
