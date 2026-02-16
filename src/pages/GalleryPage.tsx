import PageLayout from "@/components/PageLayout";
import PageTransition from "@/components/PageTransition";
import Gallery from "@/components/Gallery";

const GalleryPage = () => (
  <PageLayout>
    <PageTransition>
      <div className="pt-24">
        <Gallery />
      </div>
    </PageTransition>
  </PageLayout>
);

export default GalleryPage;
