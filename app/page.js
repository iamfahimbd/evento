import EventList from "./components/events/EventList";
import Header from "./components/Header";
import { Suspense } from "react";
import Loading from "./components/Loading";

export default function Home({searchParams:{query}}) {
  return (
    <section className="container">
      <Header />
      <Suspense key={query} fallback={<Loading />}>
      <EventList query={query} />
      </Suspense>
    </section>
  );
}
