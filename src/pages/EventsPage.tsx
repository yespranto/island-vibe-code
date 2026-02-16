import PageLayout from "@/components/PageLayout";
import PageTransition from "@/components/PageTransition";
import Events from "@/components/Events";

const EventsPage = () => (
  <PageLayout>
    <PageTransition>
      <div className="pt-24">
        <Events />
      </div>
    </PageTransition>
  </PageLayout>
);

export default EventsPage;
