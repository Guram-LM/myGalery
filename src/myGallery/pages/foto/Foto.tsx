import { useNavigate, useParams } from "react-router-dom"
import useGetFoto from "../../components/hook/useGetFoto"
import Loader from "../loader/Loader"
import DetailCard from "./DetailCard"
import Modal from "../../components/modal/Modal"
import { useEffect, useState } from "react"
import { useGlobalState } from "../../zustand/useGlobalState"


const Foto = () => {

    const {id} = useParams()
    const [open, setOpen] = useState(true)
    const navigate = useNavigate()

    const { cachePhoto, getCachedPhoto} = useGlobalState()

    const isCechFoto = id ? getCachedPhoto(id) : undefined


    const {data, isLoading } = useGetFoto(id as string, {
      enabled: !isCechFoto 
    })

    useEffect(() => {
      if(data) cachePhoto(data)
    }, [data])

    const foto = isCechFoto || data

    const closed = () => {
        setOpen(false)
        navigate("/")
    }

   

    
    if(isLoading || !isCechFoto) return <Loader/>
    if (!foto) return <p className="text-center mt-20 text-gray-500">Photo not found</p>

  return (

    <Modal closed={closed} open={open}>
        <DetailCard data={foto}/>
    </Modal>



    
  )
}
export default Foto