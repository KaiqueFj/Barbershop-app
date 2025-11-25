import { FunnelIcon } from "@heroicons/react/24/outline";

export default function Filter() {
  return (
    <button
      className="
        flex items-center justify-center
        w-10 h-10
        bg-primary-200
        rounded-xl
        hover:bg-primary-300
        active:scale-95
        transition-all
        cursor-pointer
      "
    >
      <FunnelIcon className="w-12 h-5 text-primary-500 " />
    </button>
  );
}
