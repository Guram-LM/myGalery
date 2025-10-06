import { useState, useEffect } from "react";
import useDebounc from "../../components/hook/useDebounc";
import useSearshPhoto from "../../components/hook/useSearshPhoto";
import Loader from "../loader/Loader";
import type { GalleryType } from "../../components/interface/Interface";
import { useNavigate } from "react-router-dom";

const Search = () => {
  const [searchRezult, setsearchRezult] = useState("");
  const debauns = useDebounc(searchRezult);
  const [page, setPage] = useState(1);

  const { data, isLoading } = useSearshPhoto(debauns, page);
  const galleryPage: GalleryType[] = data?.results ?? [];

  
  const [gallery, setGallery] = useState<GalleryType[]>([]);

  
  useEffect(() => {
  if (!galleryPage || galleryPage.length === 0) return;

  if (page === 1) {
    setGallery(galleryPage);
  } else {
    setGallery((prev) => [...prev, ...galleryPage]);
  }
}, [page, galleryPage]);


const navigate = useNavigate()

const navFN = (id: string) => {
    navigate(`/foto/${id}`)
}








  return (
    <div className=" w-full flex flex-col items-center ">
      {/* Search bar */}
      <form
        onSubmit={(e) => e.preventDefault()}
        className="w-full max-w-xl mt-15 mb-10"
      >
        <input
          type="text"
          placeholder="🔍 Search beautiful photos..."
          value={searchRezult}
          onChange={(e) => setsearchRezult(e.target.value)}
          className="w-full px-5 py-3 text-lg rounded-2xl border border-gray-300 shadow-sm outline-none 
                     focus:ring-2 focus:ring-blue-400 focus:border-blue-400 transition"
        />
      </form>

      {/* Loader */}
      {isLoading && (
        <div className="flex justify-center items-center w-full">
          <Loader />
        </div>
      )}

      {/* Gallery */}
      {!isLoading && gallery.length > 0 && (
        <div
          className="grid gap-6 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 
                     w-full max-w-6xl"
        >
          {gallery.map((item) => (
            <div
              onClick={() => navFN(item.id)}
              key={item.id}
              className="group relative overflow-hidden rounded-2xl shadow-md hover:shadow-xl transition-shadow duration-300"
            >
              <img
                src={item.urls.regular}
                alt={item.alt_description || "photo"}
                className="w-full h-64 object-cover transition-transform duration-300 group-hover:scale-105"
              />
              <div
                className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 
                           flex items-end justify-between text-white p-4 transition"
              >
                <p className="text-sm">📸 {item.user.name || "Unknown"}</p>
                <a
                  href={item.links.html}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-sm underline hover:text-blue-300"
                >
                  View
                </a>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* Empty state */}
      {!isLoading && debauns && gallery.length === 0 && (
        <p className="text-gray-500 mt-10 text-lg">
          No results found for “{debauns}”
        </p>
      )}

      {/* Load more */}
      {gallery.length > 0 && (
        <button
          onClick={() => setPage((prev) => prev + 1)}
          className="mt-15 mb-15 px-6 py-3 bg-blue-500 text-white text-lg font-medium 
                     rounded-2xl shadow hover:bg-blue-600 transition"
        >
          Load more
        </button>
      )}
    </div>
  );
};

export default Search;
