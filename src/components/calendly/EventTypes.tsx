import type { CalendlyEventType } from "@/actions/calendly/eventTypes";

export default function EventTypes({ events }: { events: CalendlyEventType[] }) {
  return (
    <section>
      <h2>Your public event types</h2>
      <ul>
        {events.map(({ name, duration }, index) => (
          <li key={index}>
            {name} · {duration} minutes
          </li>
        ))}
      </ul>
    </section>
  );
}
