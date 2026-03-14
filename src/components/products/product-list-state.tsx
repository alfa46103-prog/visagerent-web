// Компоненты состояний списка товаров:
// - loading
// - error
// - empty
//
// Это помогает не тащить весь условный рендер в page.tsx.

type ProductListStateProps = {
  title: string;
  description: string;
};

export function ProductListState({
  title,
  description,
}: ProductListStateProps) {
  return (
    <div className="rounded-[28px] border border-zinc-800 bg-[#111317] p-8">
      <div className="text-lg font-medium text-zinc-100">{title}</div>
      <div className="mt-2 text-sm leading-6 text-zinc-400">{description}</div>
    </div>
  );
}