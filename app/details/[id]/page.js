import EventDetails from "@/app/components/events/eventDetails/EventDetails";
import EventVenue from "@/app/components/events/eventDetails/EventVenue";
import HeroSection from "@/app/components/events/eventDetails/HeroSection";

export default function eventDetailsPage() {
  return (
    <>
      <HeroSection />
      <section className="container">
        <div className="grid grid-cols-5 gap-12 my-12">
          <EventDetails />
          <EventVenue />
        </div>
      </section>
    </>
  );
}
