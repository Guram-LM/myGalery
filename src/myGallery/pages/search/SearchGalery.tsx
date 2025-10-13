import React from 'react';
import type { GalleryType } from '../../components/interface/Interface';
import { Dovload, Herz } from '../../components/icones/Icones';

interface SearchGaleryProp {
  gallery: GalleryType[];
  navFN: (id: string) => void;
}

const SearchGalery: React.FC<SearchGaleryProp> = ({ gallery, navFN }) => {
  return (
    <>
      {gallery.length > 0 && (
        <div className="p-4">
          <div className="columns-1 sm:columns-2 md:columns-3 lg:columns-4 gap-4 space-y-4">
            {gallery.map((el, ind) => {
              return (
                <div
                  key={`${el.id}-${ind}`}
                  onClick={() => navFN(el.id)}
                  className="group relative break-inside-avoid cursor-pointer overflow-hidden rounded-xl shadow-lg
                         hover:shadow-2xl transition-all duration-300"
                  style={{
                    aspectRatio: `${el.width} / ${el.height}`,
                  }}
                >
                  <img
                    src={el.urls.small}
                    alt={el.alt_description ?? ''}
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                  />

                  <div
                    className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-black/40
                              opacity-0 group-hover:opacity-100 transition-opacity duration-300"
                  ></div>

                  <div className="absolute top-2 right-2 flex gap-2 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                    <button
                      className="bg-black/60 text-white px-3 py-1.5 rounded-full hover:bg-teal-500 transition-colors cursor-pointer"
                      onClick={(e) => e.stopPropagation()}
                    >
                      <Herz />
                    </button>
                    <button
                      className="bg-black/60 text-white text-3xl font-bold px-3 py-3 rounded-full hover:bg-teal-500 transition-colors cursor-pointer"
                      onClick={(e) => e.stopPropagation()}
                    >
                      <Dovload />
                    </button>
                  </div>
                  {el.alt_description && (
                    <div
                      className="absolute bottom-0 left-0 right-0 p-4
                                opacity-0 group-hover:opacity-100 transition-all duration-300 transform
                                translate-y-2 group-hover:translate-y-0"
                    >
                      <p className="text-white text-sm font-medium line-clamp-2 drop-shadow-lg">
                        {el.alt_description}
                      </p>
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      )}
    </>
  );
};

export default SearchGalery;
