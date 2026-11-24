import { useEffect } from "react";
import { Outlet, useLocation } from "react-router-dom";
import AOS from "aos";
import Header from "../components/layout/Header";
import Footer from "../components/layout/Footer";
import ScrollTopButton from "../components/layout/ScrollTopButton";
import ChatWidget from "../features/chat/components/ChatWidget";

export default function MainLayout() {
  const { pathname } = useLocation();

  useEffect(() => {
    AOS.init({
      duration: 600,
      easing: "ease-in-out",
      once: true,
      mirror: false,
    });
  }, []);

  useEffect(() => {
    window.scrollTo(0, 0);
    AOS.refresh();
  }, [pathname]);

  return (
    <>
      <Header />
      <main className="main">
        <Outlet />
      </main>
      <Footer />
      <ChatWidget />
      <ScrollTopButton />
    </>
  );
}
