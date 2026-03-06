export function TrustBadges() {
  const badges = [
    {
      title: "Replacement Warranty",
      description: "Hassle-free replacement within warranty period",
    },
    {
      title: "The Finest Materials",
      description: "Quality you can trust",
    },
    {
      title: "Easy Returns & Exchange",
      description: "30-day returns, no questions asked",
    },
  ];

  return (
    <section className="border-y border-border bg-muted/50 py-8 md:py-10">
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-1 gap-8 md:grid-cols-3 md:gap-6">
          {badges.map((badge) => (
            <div
              key={badge.title}
              className="flex flex-col items-center text-center"
            >
              <h3 className="font-semibold text-foreground">{badge.title}</h3>
              <p className="mt-1 text-sm text-muted-foreground">
                {badge.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
