import "@fontsource/instrument-serif/latin-400.css";
import "@fontsource/instrument-serif/latin-400-italic.css";
import "@fontsource/anton/latin-400.css";
import "@fontsource-variable/bricolage-grotesque";
import "@fontsource-variable/dm-sans/index.css";
import "./style.css";
const title = "Ishika Patel | Full-Stack Web Developer";
const description =
  "Explore Ishika Patel’s Shopify storefronts, full-stack web applications and development experience. Get in touch for freelance projects and roles.";
export const metadata = {
  title,
  description,
  robots: { index: true, follow: true },
  openGraph: { title, description, type: "website" },
};
export default function Layout({ children }) {
  return (
    <html lang="en" data-theme="dark" suppressHydrationWarning>
      <head>
        <script
          dangerouslySetInnerHTML={{
            __html:
              "try{if(localStorage.theme==='light')document.documentElement.dataset.theme='light'}catch{}",
          }}
        />
      </head>
      <body>{children}</body>
    </html>
  );
}
