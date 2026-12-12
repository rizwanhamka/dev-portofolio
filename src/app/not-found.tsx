import { Container } from "@/components/ui/layout";
import { Meta } from "@/components/ui/type";
import { ButtonLink } from "@/components/ui/button";

export default function NotFound() {
  return (
    <Container className="flex min-h-[60vh] flex-col items-start justify-center py-24">
      <Meta>404 · 00:00:00:00</Meta>
      <h1 className="mt-4 text-h3 font-[450] text-ink md:text-h2">This frame was never rendered</h1>
      <p className="mt-4 max-w-[32rem] text-lead text-ink-2">The page you asked for does not exist. The work is still where it was.</p>
      <div className="mt-8">
        <ButtonLink href="/#work">See the work</ButtonLink>
      </div>
    </Container>
  );
}
