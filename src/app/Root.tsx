import { Outlet } from "react-router";
import { Navigation } from "./components/Navigation";
import { Footer } from "./components/Footer";
import { ScrollToTop } from "./components/ScrollToTop";
import { LangProvider } from "./i18n";

export default function Root() {
  return (
    <LangProvider>
      <ScrollToTop />
      <Navigation />
      <main id="main">
        <Outlet />
      </main>
      <Footer />
    </LangProvider>
  );
}
