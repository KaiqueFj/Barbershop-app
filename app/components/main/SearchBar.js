import { MagnifyingGlassIcon } from "@heroicons/react/24/outline";
import Filter from "./Filter";

export default function SearchBar() {
  return (
    <div className="flex items-center w-full gap-3 mx-7 self-start">
      {/* Input wrapper */}
      <div className="relative w-3/4">
        <MagnifyingGlassIcon className="w-5 h-5 absolute left-3 top-1/2 -translate-y-1/2 text-primary-500" />

        <input
          type="text"
          placeholder="Pesquisar..."
          name="search placeholder"
          className="
            bg-primary-200
            py-3 pl-11 pr-3 w-full
            rounded-2xl
            text-sm
            focus:outline-none focus:ring-2 focus:ring-primary-300
            transition-all
          "
        />
      </div>

      <Filter />
    </div>
  );
}
