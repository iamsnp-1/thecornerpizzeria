import { OrderListProvider } from "@/components/OrderListContext";
import { Navbar } from "@/components/Navbar";
import { PizzaScroll } from "@/components/PizzaScroll";
import { OrganicDivider } from "@/components/OrganicDivider";
import { MenuSection } from "@/components/MenuSection";
import { StoryGallerySection } from "@/components/StoryGallerySection";
import { ReviewsSection } from "@/components/ReviewsSection";
import { LocationFooter } from "@/components/LocationFooter";
import { TableOrderDrawer } from "@/components/TableOrderDrawer";

export default function HomePage() {
  return (
    <OrderListProvider>
      <Navbar />
      <main>
        <PizzaScroll />
        <OrganicDivider
          topColor="transparent"
          bottomColor="#f5e6d3"
          variant="wave-a"
          className="-mt-12 sm:-mt-16 md:-mt-24 h-12 sm:h-16 md:h-24 relative z-20"
        />
        <MenuSection />
        <OrganicDivider
          topColor="#f5e6d3"
          bottomColor="#24140e"
          variant="wave-a"
          className="h-12 sm:h-16 md:h-24"
        />
        <StoryGallerySection />
        <OrganicDivider
          topColor="#24140e"
          bottomColor="#f5e6d3"
          variant="scallop"
          className="h-10 sm:h-14 md:h-20"
        />
        <ReviewsSection />
        <OrganicDivider
          topColor="#f5e6d3"
          bottomColor="#a93215"
          variant="wave-b"
          className="h-12 sm:h-16 md:h-24"
        />
      </main>
      <LocationFooter />
      <TableOrderDrawer />
    </OrderListProvider>
  );
}
