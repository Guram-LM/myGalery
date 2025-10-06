import { useEffect } from "react"
import useGaleryInfinitiQuery from "../../components/hook/useGaleryInfinitiQuery"
import Loader from "../loader/Loader"
import type { GalleryType } from "../../components/interface/Interface"
import Galerycard from "./Galerycard"


const Galery = () => {
    const {data, isLoading, fetchNextPage, isFetchingNextPage, hasNextPage} = useGaleryInfinitiQuery()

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

    console.log("ინფინიტი სქროლი", data)
    if(isLoading) return <Loader/>
  return (
    <Galerycard data={galeryArrey}/>
  )
}

export default Galery