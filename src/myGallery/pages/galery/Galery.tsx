import { useEffect } from "react"
import useGaleryInfinitiQuery from "../../components/hook/useGaleryInfinitiQuery"
import Loader from "../loader/Loader"
import type { GalleryType } from "../../components/interface/Interface"
import Galerycard from "./Galerycard"
import { useGlobalState } from "../../zustand/useGlobalState"
import { useNavigate } from "react-router-dom"
import ErrorPage from "../erro/ErrorPage"


const Galery = () => {

    const {scrollY, saveScroll, cachePhoto} = useGlobalState()

      useEffect(() => {
        window.scrollTo(0, scrollY)
    }, [scrollY])

    const navigate = useNavigate()

    const navFoto = (poto: GalleryType) => {
        cachePhoto(poto)
        saveScroll(window.scrollY)
        navigate(`foto/${poto.id}`)
    }




    const {data, isLoading, isError, fetchNextPage, isFetchingNextPage, hasNextPage} = useGaleryInfinitiQuery()

    useEffect(() => {
        const nextPag = () => {
            const screnHeight = window.innerHeight
            const scrolPosition = window.scrollY
            const contentHeigth = document.documentElement.scrollHeight

            if(screnHeight + scrolPosition >= contentHeigth -150) {
                if(hasNextPage && !isFetchingNextPage) {
                    fetchNextPage()
                }
            }
        }
        window.addEventListener("scroll", nextPag)
        return () => removeEventListener("scroll", nextPag)
    }, [fetchNextPage, isFetchingNextPage, hasNextPage])

    const galeryArrey:GalleryType[] = data?.pages.flat() ?? []


    if(isLoading) return <Loader/>
    if(isError) return <ErrorPage/>
  return (
    <Galerycard data={galeryArrey} navFoto={navFoto} />
  )
}

export default Galery