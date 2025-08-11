import EventDetails from "@/app/components/events/eventDetails/EventDetails";
import EventVenue from "@/app/components/events/eventDetails/EventVenue";
import HeroSection from "@/app/components/events/eventDetails/HeroSection";
import { getEventById } from "@/db/queries";

export async function generateMetadata({params: {id}}) {
  const eventInfo = await getEventById(id);

  return {
    title: `Evento - ${eventInfo?.name}`,
    description: eventInfo?.details,
    openGraph: {
      images: [eventInfo?.imageUrl]
    }
  }
}

export default async function eventDetailsPage({ params: { id } }) {
  const eventInfo = await getEventById(id);
  console.log("single event", eventInfo);
  return (
    <>
      <HeroSection eventInfo={eventInfo} />
      <section className="container">
        <div className="grid grid-cols-5 gap-12 my-12">
          <EventDetails details={eventInfo?.details} swags={eventInfo?.swags} />
          <EventVenue location={eventInfo?.location} />
        </div>
      </section>
    </>
  );
}
