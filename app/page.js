import EventList from "./components/events/EventList";
import SearchBox from "./components/SearchBox";

export default function Home() {
  return (
    <section className="container">
      <SearchBox />
      <EventList />
    </section>
  );
}
