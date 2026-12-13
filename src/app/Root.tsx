import { Outlet } from "react-router";
import { Navigation } from "./components/Navigation";
import { Footer } from "./components/Footer";
import { ScrollToTop } from "./components/ScrollToTop";
import { LangProvider } from "./i18n";

export default function Root() {
  return (
    <LangProvider>
      <div className="dark flex min-h-screen flex-col bg-[#0a0a0f] font-sans text-zinc-200 antialiased">
        <ScrollToTop />
        <Navigation />
        <main className="flex-1">
          <Outlet />
        </main>
        <Footer />
      </div>
    </LangProvider>
  );
}
