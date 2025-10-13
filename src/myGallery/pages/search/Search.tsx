import { useEffect } from "react";
import useDebounc from "../../components/hook/useDebounc";
import useSearshPhoto from "../../components/hook/useSearshPhoto";
import { useNavigate } from "react-router-dom";
import { useGlobalState } from "../../zustand/useGlobalState";
import SearchInpute from "./SearchInpute";
import SearchGalery from "./SearchGalery";
import NotFound from "./NotFound";
import NextPageBotton from "./NextPageBotton";
import SearchOad from "./SearchOad";
import ErrorPage from "../erro/ErrorPage";

const Search = () => {
  const navigate = useNavigate();

  const {
    searchQuery,
    setSearchQuery,
    gallery,
    resetGallery,
    appendGallery,
    page,
    setPage,
    saveScroll,
    scrollY,
    clear,
  } = useGlobalState();

  
  const debauns = useDebounc(searchQuery);

  
  const { data, isLoading, isError, isFetching } = useSearshPhoto(debauns, page);
  const galleryPage = data?.results ?? [];

  
  useEffect(() => {
    if (!galleryPage || galleryPage.length === 0) return;

    if (page === 1) resetGallery(galleryPage);
    else appendGallery(galleryPage);
  }, [page, galleryPage]);

  
  useEffect(() => {
    if (debauns.trim() === "") {
      clear();
    }
  }, [debauns]);

  
  useEffect(() => {
    window.scrollTo(0, scrollY);
  }, [scrollY]);


  const navFN = (id: string) => {
    saveScroll(window.scrollY);
    navigate(`/foto/${id}`);
  };

  if(isError) return <ErrorPage/>
  return (
    <div className="w-full flex flex-col items-center">
   
      <SearchInpute searchQuery={searchQuery} setSearchQuery={setSearchQuery} />
      <SearchOad gallery={gallery} isLoading={isLoading} />
      <SearchGalery gallery={gallery}  navFN={navFN}/>
      <NotFound debauns={debauns} gallery={gallery} isLoading={isLoading} />
      <NextPageBotton gallery={gallery} isFetching={isFetching} page={page} setPage={setPage} />
    
    </div>
  );
};

export default Search;
