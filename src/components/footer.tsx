export function Footer() {
  return (
    <footer className="border-t bg-muted/40">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 py-10 flex flex-col md:flex-row items-center justify-between gap-4">
        <div className="flex items-center gap-2 font-bold text-lg">
          <span className="text-xl">🐾</span>
          <span>PugWorld</span>
        </div>
        <p className="text-sm text-muted-foreground text-center">
          Made with love for pug enthusiasts everywhere. All pug photos via{" "}
          <a
            href="https://picsum.photos"
            target="_blank"
            rel="noopener noreferrer"
            className="underline underline-offset-4 hover:text-foreground transition-colors"
          >
            Picsum Photos
          </a>
          .
        </p>
        <p className="text-sm text-muted-foreground">
          &copy; {new Date().getFullYear()} PugWorld
        </p>
      </div>
    </footer>
  );
}
