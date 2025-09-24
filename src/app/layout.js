import './globals.css';
import {routing} from '@/i18n/routing';
import Script from 'next/script';
import ClientProviders from '@/components/ClientProvider';


const themeInitializerScript = `
  try {
    const persistRoot = localStorage.getItem("persist:root");
    if (persistRoot) {
      const theme = JSON.parse(JSON.parse(persistRoot).theme)?.mode;
      if (theme === "dark") {
        document.documentElement.classList.add("dark");
      } else {
        document.documentElement.classList.remove("dark");
      }
    }
  } catch (_) {}
`;

export default async function LocaleLayout({children}) {

  return (
    <html lang={"en"} className="scroll-smooth">
      <head>
        <Script id="theme-init" strategy="beforeInteractive">
          {themeInitializerScript}
        </Script>
      </head>
      <body>
        {/* All client wrappers live inside ClientProviders */}
        <ClientProviders>
          {children}
        </ClientProviders>
      </body>
    </html>
  );
}
