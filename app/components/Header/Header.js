import { BellIcon } from "@heroicons/react/24/outline";
import UserInfo from "./UserInfo";

export default function Header() {
  return (
    <header className="w-full px-2 py-4 sticky top-0 z-50">
      <div className="flex flex-row gap-3 items-center max-w-7xl mx-auto">
        <UserInfo />

        <button
          className="
          justify-center
            w-10 h-10 flex items-center 
            bg-primary-200 text-primary-500
            rounded-xl shadow-sm
            hover:bg-primary-300 hover:shadow-md
            transition-all cursor-pointer
          "
        >
          <BellIcon className="w-6 h-6" />
        </button>
      </div>
    </header>
  );
}
