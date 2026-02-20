export function BackgroundMotion() {
  return (
    <div className="pointer-events-none fixed inset-0 -z-10 overflow-hidden bg-[#05040a] noise">
      <div className="absolute inset-0 bg-[linear-gradient(rgba(139,92,246,0.12)_1px,transparent_1px),linear-gradient(90deg,rgba(139,92,246,0.12)_1px,transparent_1px)] bg-[size:42px_42px] opacity-30" />
      <div className="absolute -left-24 top-0 h-[40rem] w-[40rem] rounded-full bg-purple-600/25 blur-3xl animate-aurora" />
      <div className="absolute right-0 top-32 h-[28rem] w-[28rem] rounded-full bg-fuchsia-500/20 blur-3xl animate-aurora" />
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-transparent to-black/70" />
      <div className="absolute left-0 h-24 w-full bg-gradient-to-b from-white/10 to-transparent opacity-10 animate-scanline" />
    </div>
  );
}
