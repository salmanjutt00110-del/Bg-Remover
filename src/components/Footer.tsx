export default function Footer() {
  return (
    <footer className="border-t border-border-subtle mt-20 py-8 px-6">
      <div className="max-w-[1200px] mx-auto flex flex-col sm:flex-row items-center justify-between gap-4 text-sm text-text-muted">
        <div className="flex items-center gap-2">
          <span className="font-kanit text-base font-bold">
            <span className="bg-gradient-to-r from-accent-cyan to-accent-violet bg-clip-text text-transparent">
              BG
            </span>
            <span className="text-text-primary"> Remover</span>
          </span>
          <span className="text-text-muted/60">© 2025 BG Remover Pro</span>
        </div>
        <span className="text-text-muted/50 text-xs">
          Built with remove.bg API
        </span>
      </div>
    </footer>
  );
}
