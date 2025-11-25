import Image from "next/image";

import { BellIcon } from "@heroicons/react/24/solid";

export default function UserInfo() {
  return (
    <div className="flex flex-row  w-full gap-4 p-2">
      <Image
        src="/assets/user/avatar-icon.jpg"
        alt="user"
        width={40}
        height={40}
      />
      <div className="flex flex-col gap-1">
        <p className="text-gray-400 font-normal text-xs">Bem-vindo !</p>
        <p className="text-lg text-primary-600 font-semibold">
          Kaique Ferraz de Jesus
        </p>
      </div>
    </div>
  );
}
