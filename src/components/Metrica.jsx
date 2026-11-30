import { useEffect } from "react"
import { useLocation } from "react-router"

const YM_ID = 114643085

export const Metrika = () => {
    const location = useLocation()

    useEffect(() => {
        if (typeof window.ym !== "function") return
        window.ym(YM_ID, "hit", window.location.href, {
            title: document.title
        })
        
    }, [location.pathname, location.search])

    return null
}