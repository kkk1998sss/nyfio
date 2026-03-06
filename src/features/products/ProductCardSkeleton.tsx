export function ProductCardSkeleton() {
  return (
    <article className="flex flex-col rounded-lg border border-border bg-card overflow-hidden h-full animate-pulse">
      <div className="aspect-square bg-muted shrink-0" />
      <div className="flex flex-1 flex-col p-4">
        <div className="mb-2 space-y-1">
          <div className="h-4 w-full rounded bg-muted" />
          <div className="h-4 w-2/3 rounded bg-muted" />
        </div>
        <div className="mb-3 flex items-center gap-2">
          <div className="h-5 w-16 rounded bg-muted" />
          <div className="h-4 w-12 rounded bg-muted/80" />
        </div>
        <div className="mb-2 flex flex-wrap justify-center gap-2 min-h-[1.5rem]">
          <div className="h-5 w-5 rounded-full bg-muted" />
          <div className="h-5 w-5 rounded-full bg-muted" />
          <div className="h-5 w-5 rounded-full bg-muted" />
        </div>
        <div className="mb-4 flex flex-wrap justify-center gap-2 min-h-8">
          <div className="h-7 w-10 rounded bg-muted" />
          <div className="h-7 w-10 rounded bg-muted" />
          <div className="h-7 w-10 rounded bg-muted" />
        </div>
        <div className="mt-auto flex flex-col gap-2">
          <div className="h-9 w-full rounded-md bg-muted" />
          <div className="h-9 w-full rounded-md bg-muted/80" />
        </div>
      </div>
    </article>
  );
}
