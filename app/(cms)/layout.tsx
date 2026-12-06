export default function CmsLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="it" suppressHydrationWarning>
      <body id="outstatic">{children}</body>
    </html>
  );
}
