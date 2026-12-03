import { Button } from "@oddones/ui";

export default function HomePage() {
  return (
    <main className="flex min-h-dvh flex-col items-center justify-center gap-6">
      <h1 className="display">Odd Ones</h1>

      <p className="body-lg">Stories, projects and experiments.</p>

      <div className="flex gap-4">
        <Button>Primary</Button>
        <Button variant="secondary">Secondary</Button>
      </div>
    </main>
  );
}
