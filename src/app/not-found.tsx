import { Button } from "@/components/ui/Button";

export default function NotFound() {
  return (
    <section className="bg-white section-padding">
      <div className="container-editorial text-center max-w-prose mx-auto">
        <p className="label-caps mb-6">404</p>
        <h1 className="headline-display text-display-sm md:text-display-md mb-6">
          Page not found
        </h1>
        <p className="prose-editorial text-body-lg mb-10">
          The page you are looking for does not exist or has been moved.
        </p>
        <Button href="/" size="lg">
          Return Home
        </Button>
      </div>
    </section>
  );
}
