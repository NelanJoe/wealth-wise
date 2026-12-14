import { lazy, Suspense, useState, type ReactNode } from "react";
import { RouterProvider, createBrowserRouter } from "react-router-dom";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { ReactQueryDevtools } from "@tanstack/react-query-devtools";
import { Toaster } from "react-hot-toast";

import BaseLayout from "@/layouts/base.layout";
import NotFound from "@/pages/not-found";
const AuthLayout = lazy(() => import("@/layouts/auth.layout"));
const HomePage = lazy(() => import("@/pages/home"));
const CalculatorPage = lazy(() => import("@/pages/calculators"));
const ArticlePage = lazy(() => import("@/pages/article"));
const AboutPage = lazy(() => import("@/pages/about"));
const Threads = lazy(() => import("@/pages/threads"));
const ThreadShow = lazy(() => import("@/pages/threads/show"));
const ThreadsCreate = lazy(() => import("@/pages/threads/create"));
const LoginPage = lazy(() => import("@/pages/auth/login"));
const RegisterPage = lazy(() => import("@/pages/auth/register"));

const withPageSuspense = (page: ReactNode) => (
  <Suspense
    fallback={
      <div
        role="status"
        className="grid min-h-[50vh] place-items-center text-sm text-muted-foreground"
      >
        Memuat halaman...
      </div>
    }
  >
    {page}
  </Suspense>
);

const router = createBrowserRouter([
  {
    path: "/",
    element: <BaseLayout />,
    errorElement: <NotFound />,
    children: [
      { index: true, element: withPageSuspense(<HomePage />) },
      {
        path: "kalkulator",
        element: withPageSuspense(<CalculatorPage />),
      },
      { path: "forum", element: withPageSuspense(<Threads />) },
      {
        path: "threads/create",
        element: withPageSuspense(<ThreadsCreate />),
      },
      {
        path: "threads/:threadId",
        element: withPageSuspense(<ThreadShow />),
      },
      { path: "artikel", element: withPageSuspense(<ArticlePage />) },
      { path: "tentang", element: withPageSuspense(<AboutPage />) },
    ],
  },
  {
    element: withPageSuspense(<AuthLayout />),
    children: [
      { path: "login", element: withPageSuspense(<LoginPage />) },
      { path: "register", element: withPageSuspense(<RegisterPage />) },
    ],
  },
]);

const Providers = () => {
  const [queryClient] = useState(() => {
    return new QueryClient({});
  });

  return (
    <QueryClientProvider client={queryClient}>
      <RouterProvider router={router} />
      <Toaster position="top-right" />
      {import.meta.env.DEV && <ReactQueryDevtools initialIsOpen={false} />}
    </QueryClientProvider>
  );
};

export default function App() {
  return <Providers />;
}
