import PageLayout from "@/components/PageLayout";
import PageTransition from "@/components/PageTransition";
import About from "@/components/About";
import Reviews from "@/components/Reviews";

const VibePage = () => (
  <PageLayout>
    <PageTransition>
      <div className="pt-24">
        <About />
        <div className="reggae-stripe" />
        <Reviews />
      </div>
    </PageTransition>
  </PageLayout>
);

export default VibePage;
