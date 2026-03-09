import "@/styles/globals.css";
import SiteFooter from "@/components/SiteFooter";
import SiteNavbar from "@/components/SiteNavbar";
import { Poppins } from "next/font/google";
import { useRouter } from "next/router";
import { featuresBaseBg, featuresOverlayBg } from "@/utils/featuresPageData";
import Link from "next/link";
import { useEffect } from "react";

const poppins = Poppins({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
});

const PUBLIC_ROUTES = ["/", "/register", "/login"];

export default function App({ Component, pageProps }) {
  const router = useRouter();
  const { pathname } = router;
  const isAuthPage = PUBLIC_ROUTES.includes(pathname);
  const hideFooter = isAuthPage;

  useEffect(() => {
    const token = localStorage.getItem("token");
    if (!PUBLIC_ROUTES.includes(pathname) && !token) {
      router.replace("/");
    }
  }, [pathname, router]);

  return (
    <div
      className={`${poppins.className} min-h-screen text-white`}
      style={{ backgroundColor: featuresBaseBg, backgroundImage: featuresOverlayBg }}
    >
      {isAuthPage ? (
        <header className="relative z-30 bg-transparent">
          <div className="mx-auto flex w-full max-w-455 items-center px-6 py-5 sm:px-10 lg:px-16">
            <Link href="/" className="text-[clamp(2rem,2.2vw,3.2rem)] font-extrabold tracking-tight text-white">
              craftedby.ai
            </Link>
          </div>
        </header>
      ) : (
        <SiteNavbar />
      )}
      <main>
        <Component {...pageProps} />
      </main>
      {!hideFooter && <SiteFooter />}
    </div>
  );
}
