import { useEffect, useState } from "react";


const useDebounc = <T>(value: T, diley= 500) => {
    const [debounc, setDebounc] = useState(value);
    useEffect(() => {
        const time = setTimeout(() => setDebounc(value), diley)
        return () => clearTimeout(time)
    }, [value, diley])
    return debounc
}

export default useDebounc