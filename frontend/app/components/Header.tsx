import Link from "next/link";
import { LuPlus } from "react-icons/lu";

export default function Header() {
  return (
    <header className="w-full h-fit flex items-center justify-center p-2 pb-0 px-2 sm:px-8">
      <nav className="w-full h-fit flex items-center justify-between p-2.5 ps-8 rounded-full bg-neutral-200/60">
        <Link href={"/"} className="text-lg">
          notebook
        </Link>
        <Link
          href={"/create"}
          className="w-fit h-fit flex items-center gap-2.5 ps-4 pe-6 py-3 rounded-full bg-neutral-300"
        >
          <LuPlus className="text-lg" />
          New Note
        </Link>
      </nav>
    </header>
  );
}
