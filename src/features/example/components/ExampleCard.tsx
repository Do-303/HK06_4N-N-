type ExampleCardProps = {
  title: string;
  description: string;
};

export function ExampleCard({ title, description }: ExampleCardProps) {
  return (
    <div className="rounded-lg border border-black/10 p-4 dark:border-white/15">
      <h3 className="font-semibold">{title}</h3>
      <p className="text-sm opacity-80">{description}</p>
    </div>
  );
}
