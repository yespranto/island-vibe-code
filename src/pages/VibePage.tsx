import PageLayout from "@/components/PageLayout";
import About from "@/components/About";
import Reviews from "@/components/Reviews";

const VibePage = () => (
  <PageLayout>
    <div className="pt-24">
      <About />
      <div className="reggae-stripe" />
      <Reviews />
    </div>
  </PageLayout>
);

export default VibePage;
