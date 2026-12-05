import Terminal404 from "@/components/Terminal404";

export default function NotFound() {
  return (
    <article className="grid min-h-[60vh] grid-cols-1 items-center gap-10 py-16 lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] lg:gap-14">
      <div className="flex flex-col gap-4">
        <p className="font-display text-[88px] font-bold leading-none tracking-[-0.04em] text-primary sm:text-[128px]">
          404
        </p>
        <h1 className="title sm:text-6xl">cannot find...</h1>
        <p className="max-w-[44ch] text-[17px] text-muted-foreground">
          Maybe forgot the domain name renewal or deleted the page <i>lol</i>. The terminal knows the way back.
        </p>
      </div>
      <Terminal404 />
    </article>
  );
}
