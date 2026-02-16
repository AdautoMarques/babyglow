export function Section({
  title,
  emoji,
  children,
}: {
  title: string;
  emoji: string;
  children: React.ReactNode;
}) {
  return (
    <div className="mb-8">
      <div className="mb-3 flex items-center gap-2">
        <div className="text-xl">{emoji}</div>
        <h2 className="text-xl font-extrabold text-[#6A3BA8]">{title}</h2>
        <div className="ml-auto h-[1px] flex-1 bg-gradient-to-r from-purple-200 to-transparent" />
      </div>
      <div className="space-y-4">{children}</div>
    </div>
  );
}
