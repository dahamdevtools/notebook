import { IoFlash } from "react-icons/io5";

export default function RateLimited() {
  return (
    <div className="w-full h-fit flex items-center gap-8 p-8 rounded-2xl bg-neutral-200/50">
      <div className="w-16 aspect-square flex items-center justify-center shrink-0 rounded-full border-6 border-neutral-300 bg-neutral-200 text-neutral-500">
        <IoFlash className="text-2xl" />
      </div>
      <div className="w-full h-fit flex flex-col gap-2">
        <h3 className="text-xl text-ellipsis line-clamp-2 font-semibold">
          Rate Limit Reached
        </h3>
        <p className="text-ellipsis line-clamp-3">
          Too many requests, please try again later.
        </p>
      </div>
    </div>
  );
}
