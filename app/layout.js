export const metadata = {
  title: 'অধ্যবসায় — বিসিএস, ব্যাংক, প্রকৌশল ও সরকারি চাকরির সম্পূর্ণ স্টাডি প্ল্যাটফর্ম',
};

export const viewport = { themeColor: '#1d5b8f', width: 'device-width', initialScale: 1, viewportFit: 'cover' };

export default function RootLayout({ children }) {
  return (
    <html lang="en" data-theme="mint" suppressHydrationWarning>
      <head>
        <meta name="apple-mobile-web-app-capable" content="yes" />
        <meta name="apple-mobile-web-app-status-bar-style" content="default" />
        <meta name="referrer" content="no-referrer" />
        <link rel="manifest" href="./manifest.webmanifest" />
        <link rel="icon" type="image/svg+xml" href="./icons/icon.svg?v=2" />
        <link rel="apple-touch-icon" href="./icons/icon-192.png?v=2" />
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700&family=Plus+Jakarta+Sans:wght@600;700;800&family=Noto+Sans+Bengali:wght@400;500;600;700&family=Noto+Serif+Bengali:wght@400;500;600;700&family=STIX+Two+Text:ital,wght@0,400;0,600;0,700;1,400;1,600&family=Source+Serif+4:ital,opsz,wght@0,8..60,400;0,8..60,600;0,8..60,700;1,8..60,400&display=swap" rel="stylesheet" />
        <link rel="stylesheet" href="./styles.css?v=20261229v69" />
        <link rel="stylesheet" href="./ui-pro.css?v=20261229v69" />
      </head>
      <body suppressHydrationWarning>{children}</body>
    </html>
  );
}
