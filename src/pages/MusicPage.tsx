import PageLayout from "@/components/PageLayout";
import PageTransition from "@/components/PageTransition";
import MusicSection from "@/components/MusicSection";

const MusicPage = () => (
  <PageLayout>
    <PageTransition>
      <div className="pt-24">
        <MusicSection />
      </div>
    </PageTransition>
  </PageLayout>
);

export default MusicPage;
