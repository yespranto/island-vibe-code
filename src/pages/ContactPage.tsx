import PageLayout from "@/components/PageLayout";
import PageTransition from "@/components/PageTransition";
import Contact from "@/components/Contact";

const ContactPage = () => (
  <PageLayout>
    <PageTransition>
      <div className="pt-24">
        <Contact />
      </div>
    </PageTransition>
  </PageLayout>
);

export default ContactPage;
