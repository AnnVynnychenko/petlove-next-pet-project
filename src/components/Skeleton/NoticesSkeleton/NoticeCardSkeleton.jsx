const PET_INFO_COUNTED = 5;

export default function NoticeCardSkeleton() {
  return (
    <div
      className="flex flex-col w-full h-[454px] p-6 bg-white rounded-2xl"
      aria-hidden="true"
    >
      <div className="w-full h-44.5 rounded-2xl bg-textMain/10 animate-pulse" />
      <div className="flex justify-between gap-2 mt-6">
        <div className="h-5 w-3/5 rounded-md bg-textMain/10 animate-pulse" />
        <div className="h-4 w-10 rounded-md bg-textMain/10 animate-pulse" />
      </div>
      <div className="flex flex-col gap-4 mt-2">
        <div className="grid grid-cols-5 gap-2 shrink-0">
          {Array.from({ length: PET_INFO_COUNTED }).map((_, index) => (
            <div key={index} className="space-y-1">
              <div className="h-2.5 w-4/5 rounded bg-textMain/10 animate-pulse" />
              <div className="h-3.5 w-full rounded bg-textMain/10 animate-pulse" />
            </div>
          ))}
        </div>
        <div className="space-y-2">
          <div className="h-3.5 w-full rounded-md bg-textMain/10 animate-pulse" />
          <div className="h-3.5 w-4/5 rounded-md bg-textMain/10 animate-pulse" />
        </div>
      </div>
      <div className="mt-auto">
        <div className="h-5 w-20 mt-4 rounded-md bg-textMain/10 animate-pulse" />
        <div className="flex w-full gap-2.5 mt-3">
          <div className="h-11.5 flex-1 rounded-full bg-textMain/10 animate-pulse" />
          <div className="size-11.5 rounded-full bg-textMain/10 animate-pulse" />
        </div>
      </div>
    </div>
  );
}
