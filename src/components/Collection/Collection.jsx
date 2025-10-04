import { useEffect, useState } from "react";
import ShowCollection from "./ShowCollection/ShowCollection";
import { useLoaderData } from "react-router";

const Collection = () => {
  const data = useLoaderData();
  const [search, setSearch] = useState([]);
  const handleSearch = (e) => {
    const filteredData = e.target.value.toLowerCase();

    const results = data.filter((item) =>
      item.name.toLowerCase().includes(filteredData)
    );

    setSearch(results);
  };

  useEffect(() => {
    setSearch(data);
  }, [data]);

  return (
    <>
      <div className="text-center my-5 ">
        <input
          onChange={handleSearch}
          type="text"
          name="search"
          id="search"
          placeholder="Search"
          className="px-5 py-3 border-none outline-none shadow-lg bg-slate-100 w-1/3 rounded-lg"
        />
      </div>
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-7 lg:grid-cols-5">
        {search.map((collection) => (
          <ShowCollection key={collection.id} collection={collection} />
        ))}
      </div>
    </>
  );
};

export default Collection;
