import { Container } from "@nguyen/components/Container";
import { mockupEventDetail } from "@nguyen/mockups/event.mockup";
import { SlotSelection } from "@nguyen/module/booking/SlotSelection";

export default async function EventDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;

  return (
    <section>
      <Container>
        <SlotSelection eventData={mockupEventDetail} />
      </Container>
    </section>
  );
}