// ==============================================
// Document Component - Custom HTML Document
// ==============================================

import { Html, Head, Main, NextScript } from 'next/document'

export default function Document() {
  return (
    <Html lang="en">
      <Head>
        <meta charSet="utf-8" />
        <meta name="description" content="ReelRepurpose.ai - Automate your video repurposing across social media platforms" />
        <meta name="keywords" content="video repurposing, social media automation, Instagram reels, YouTube shorts, TikTok, LinkedIn" />
        <meta name="author" content="ReelRepurpose.ai" />
        <link rel="icon" href="/favicon.ico" />
      </Head>
      <body>
        <Main />
        <NextScript />
      </body>
    </Html>
  )
}
