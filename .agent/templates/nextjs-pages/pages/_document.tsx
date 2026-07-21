// pages/_document.tsx — HTML shell (rendered once on the server)
// Add global <head> tags, font preconnects, and body classes here.
import { Html, Head, Main, NextScript } from "next/document";

export default function Document() {
  return (
    <Html lang="en">
      <Head>
        {/* Global font preconnects — add font links here */}
      </Head>
      <body className="bg-base text-content-primary antialiased">
        <Main />
        <NextScript />
      </body>
    </Html>
  );
}
