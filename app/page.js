import SearchBar from "./components/main/SearchBar";
import Services from "./components/main/Services";

export default function Home() {
  return (
    <div className="w-screen py-6">
      <div className="flex flex-col max-w-screen items-center gap-6  justify-center mt-8">
        <SearchBar />
        <Services />
      </div>
    </div>
  );
}
