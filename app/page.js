import SearchBar from "./components/main/SearchBar";
import Services from "./components/main/Services";

export default function Home() {
  return (
    <div className="w-screen py-6">
      <div className="flex flex-col gap-6   ">
        <SearchBar />
        <Services />
      </div>
    </div>
  );
}
