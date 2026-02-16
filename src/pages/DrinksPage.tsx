import PageLayout from "@/components/PageLayout";
import PageTransition from "@/components/PageTransition";
import Drinks from "@/components/Drinks";

const DrinksPage = () => (
  <PageLayout>
    <PageTransition>
      <div className="pt-24">
        <Drinks />
      </div>
    </PageTransition>
  </PageLayout>
);

export default DrinksPage;
