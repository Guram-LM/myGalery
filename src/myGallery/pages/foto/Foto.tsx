import { useNavigate, useParams } from "react-router-dom"
import useGetFoto from "../../components/hook/useGetFoto"
import Loader from "../loader/Loader"
import DetailCard from "./DetailCard"
import Modal from "../../components/modal/Modal"
import { useState } from "react"


const Foto = () => {
    const {id} = useParams()

    const {data, isLoading } = useGetFoto(id as string)


    const [open, setOpen] = useState(true)


    const navigate = useNavigate()

    const closed = () => {
        setOpen(false)
        navigate("/")
    }

    
    if(isLoading) return <Loader/>
    if (!data) return <p className="text-center mt-20 text-gray-500">Photo not found</p>

  return (

    <Modal closed={closed} open={open}>
        <DetailCard data={data}/>
    </Modal>



    
  )
}

export default Foto