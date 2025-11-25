import data from "@/app/api/data-example.json";
import Image from "next/image";

export default function Services() {
  return (
    <div className="flex flex-col gap-4 w-full">
      <div className="flex px-4  flex-row justify-between w-full">
        <h1 className="text-lg font-semibold text-white">Serviços populares</h1>
        <h3 className="text-sm text-primary-600 font-normal">ver todos</h3>
      </div>

      <div className="w-full max-w-full px-4 flex flex-col overflow-x-auto scroll-smooth gap-2">
        <div className="flex gap-4 flex-row  ">
          {data.services.map((service) => (
            <div
              className="min-w-[260px]   flex flex-col bg-white/5 border border-white/10 rounded-2xl shadow-lg hover:shadow-xl transition-all hover:scale-[1.02]"
              key={service.id}
            >
              <div className="relative w-full aspect-square flex items-center ">
                <Image
                  src="/assets/haircut.jpg"
                  alt="Barber"
                  fill
                  className="object-cover"
                />
              </div>
              <div className="flex flex-row  p-2 items-start  justify-between">
                <div className="flex flex-col gap-2 ">
                  <p className="text-white font-medium text-base">
                    {service.type}
                  </p>
                  <span className="text-gray-400 text-xs">
                    {service.description}
                  </span>
                </div>
                <span className="text-white font-medium text-sm">
                  ${service.price}
                </span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
