export function MiniCard({
  title,
  icon,
  children,
}: {
  title: string;
  icon: string;
  children: React.ReactNode;
}) {
  return (
    <div className="rounded-3xl bg-white/80 p-4 shadow-sm ring-1 ring-pink-200">
      <div className="mb-3 flex items-center gap-2">
        <div className="text-xl">{icon}</div>
        <div className="text-sm font-semibold text-[#C63B7C]">{title}</div>
      </div>
      {children}
    </div>
  );
}
