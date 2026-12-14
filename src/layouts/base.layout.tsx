import { Outlet, ScrollRestoration } from "react-router-dom";
import Header from "@/components/common/header";
import Footer from "@/components/common/footer";

export default function BaseLayout() {
  return (
    <>
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50 focus:rounded-md focus:bg-white focus:px-4 focus:py-2 focus:text-blue-700 focus:shadow"
      >
        Lewati ke konten utama
      </a>
      <Header />
      <main id="main-content" tabIndex={-1}>
        <Outlet />
      </main>
      <ScrollRestoration
        getKey={(location) => {
          const paths = ["/forum"];
          return paths.includes(location.pathname)
            ? location.pathname
            : location.key;
        }}
      />
      <Footer />
    </>
  );
}
