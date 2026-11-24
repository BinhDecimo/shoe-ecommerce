
import BestSellersSection from "../../features/home/components/BestSellersSection";
import HeroSection from "../../features/home/components/HeroSection";
import PromoCategories from "../../features/home/components/PromoCategories";
import { usePageClass } from "../../utils/usePageClass";

export default function HomePage() {
  usePageClass("index-page");
  return (
    <>
      <HeroSection />
      <PromoCategories />
      <BestSellersSection />
    </>
  );
}
