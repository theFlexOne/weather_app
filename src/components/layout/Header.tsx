import { useState } from "react";
import logoPath from "../../assets/images/weather_app_logo_2.svg";

export default function Header({
  onSearch,
}: {
  onSearch: (query: string) => void;
}) {
  const [query, setQuery] = useState("");

  function handleSubmit(event: React.FormEvent<HTMLFormElement>): void {
    event.preventDefault();
    onSearch(query);
  }

  return (
    <div className="flex px-4 backdrop-blur-xs bg-frosty-800/80 py-2">
      <div>
        <img className="w-12 aspect-square" src={logoPath} alt="logo" />
      </div>

      <form className="flex gap-2 items-center mx-auto" onSubmit={handleSubmit}>
        <button className="grid place-items-center p-0.5 rounded-full hover:bg-frosty-100/75 cursor-pointer text-frosty-200 hover:text-frosty-700">
          <span className="material-symbols-outlined grid place-items-center">
            my_location
          </span>
        </button>
        <input
          type="search"
          className="px-3 py-1.5 text-sm bg-white/70 border-frosted w-2xs rounded-[50px] focus:bg-white focus:border-white"
          onChange={(e) => setQuery(e.target.value)}
          value={query}
        />
        <button className="grid place-items-center p-0.5 rounded-full hover:bg-frosty-100/75 cursor-pointer text-frosty-200 hover:text-frosty-700">
          <span className="material-symbols-outlined grid place-items-center">
            search
          </span>
        </button>
      </form>
    </div>
  );
}
