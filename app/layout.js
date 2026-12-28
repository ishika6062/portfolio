import "@fontsource-variable/dm-sans/index.css";
import "@fontsource/instrument-serif/latin-400-italic.css";
import "./style.css";
const title = "Ishika Patel | Full-Stack Web Developer";
const description =
  "Explore Ishika Patel’s Shopify storefronts, full-stack web applications and development experience. Get in touch for freelance projects and roles.";
export const metadata = {
  title,
  description,
  openGraph: { title, description, type: "website" },
};
export default function Layout({ children }) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <script
          dangerouslySetInnerHTML={{
            __html:
              "try{if(localStorage.theme==='dark')document.documentElement.dataset.theme='dark'}catch{}",
          }}
        />
      </head>
      <body>{children}</body>
    </html>
  );
}
