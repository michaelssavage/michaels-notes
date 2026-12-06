/// <reference types="vite/client" />
import { OG_IMAGE, WEB_HOST } from "@/lib/constants";
import "@/styles/abstracts/colors.css";
import "@/styles/abstracts/reset.css";

import { checkAuthFn } from "@/api/auth/check.api";
import { getMiniPosts, getProjects } from "@/api/posts.api";
import { Layout } from "@/components/atoms/layout";
import { NotFound } from "@/components/atoms/not-found";
import { ToastProvider } from "@/components/atoms/toast-container";
import Footer from "@/components/molecules/footer/footer";
import Navbar from "@/components/molecules/navbar/navbar";
import { emotionCache } from "@/context/emotion-cache";
import PostHogProvider from "@/context/post-hog";
import { globalStyles } from "@/styles/global.styled";
import { CacheProvider, Global } from "@emotion/react";
import type { QueryClient } from "@tanstack/react-query";
import { ReactQueryDevtools } from "@tanstack/react-query-devtools";
import {
  HeadContent,
  Outlet,
  Scripts,
  createRootRouteWithContext,
} from "@tanstack/react-router";
import { StrictMode } from "react";

interface MyRouterContext {
  queryClient: QueryClient;
}

export const Route = createRootRouteWithContext<MyRouterContext>()({
  beforeLoad: async () => {
    try {
      const { authenticated } = await checkAuthFn();
      return { isAdmin: authenticated };
    } catch {
      return { isAdmin: false };
    }
  },
  loader: async () => {
    const [miniPosts, projects] = await Promise.all([
      getMiniPosts(),
      getProjects(),
    ]);

    return {
      writingCount:
        miniPosts.blogs.length +
        miniPosts.reviews.length +
        miniPosts.bites.length,
      projectsCount: projects.length,
    };
  },
  head: () => ({
    meta: [
      { charSet: "utf-8" },
      { title: "Michael Savage" },
      { name: "viewport", content: "width=device-width, initial-scale=1" },
      { property: "og:title", content: "Michael Savage" },
      { name: "robots", content: "index,follow" },
      { name: "author", content: "Michael Savage" },
      { name: "description", content: "Personal website of Michael Savage" },
      { property: "og:site_name", content: "Michael Savage" },
      { property: "og:image", content: OG_IMAGE },
      { property: "og:type", content: "website" },
      { property: "og:url", content: `https://${WEB_HOST}` },
      {
        property: "og:description",
        content: "Personal website of Michael Savage",
      },
      { name: "theme-color", content: "#FFFCF8" },
      { name: "apple-mobile-web-app-title", content: "Notes" },
    ],
    links: [
      {
        rel: "preload",
        href: "/fonts/rawest.woff2",
        as: "font",
        type: "font/woff2",
        crossOrigin: "anonymous",
      },
      {
        rel: "preconnect",
        href: "https://fonts.gstatic.com",
        crossOrigin: "anonymous",
      },
      {
        rel: "stylesheet",
        href: "https://fonts.googleapis.com/css2?family=Mona+Sans:ital,wght@0,200..900;1,200..900&display=swap",
      },
      {
        rel: "icon",
        type: "image/png",
        href: "/favicon-96x96.png",
        sizes: "96x96",
      },
      { rel: "icon", type: "image/svg+xml", href: "/favicon.svg" },
      { rel: "shortcut icon", href: "/favicon.ico" },
      {
        rel: "apple-touch-icon",
        sizes: "180x180",
        href: "/apple-touch-icon.png",
      },
      { rel: "manifest", href: "/site.webmanifest" },
    ],
  }),
  notFoundComponent: NotFound,
  component: RootComponent,
});

function RootComponent() {
  return (
    <RootDocument>
      <StrictMode>
        <Outlet />
      </StrictMode>
    </RootDocument>
  );
}

function Providers({ children }: { children: React.ReactNode }) {
  return (
    <CacheProvider value={emotionCache}>
      <PostHogProvider>
        <ToastProvider />
        {children}
      </PostHogProvider>
    </CacheProvider>
  );
}

function RootDocument({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        <HeadContent />
      </head>
      <body>
        <Global styles={globalStyles} />

        <Providers>
          <Navbar />
          <Layout>{children}</Layout>
          <Footer />
        </Providers>

        <ReactQueryDevtools buttonPosition="bottom-left" />
        <Scripts />
      </body>
    </html>
  );
}
