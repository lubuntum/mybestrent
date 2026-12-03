import { useNavigate } from "react-router"
import {useState} from "react"
import styles from "./header.module.css"
import {ROUTES} from "../../AppRoutes"
export const Header = ({scrollToFooter}) => {
    const [isOpen, setIsOpen] = useState(false)
    const navigate = useNavigate()
    const navigateTo = (route) => {
        setIsOpen(false)
        navigate(route)
    }
    return (<>
        <header>
        <div class={`container ${styles['header-container']}`}>
            <div onClick={() => navigate('/')} class={styles.logo}>
                <i  class="fas fa-home"></i>Гостиница<span>Черногорская</span>
            </div>
            <nav>
                <ul className={`${isOpen ? styles.open : ""}`}>
                    <li onClick={()=> navigateTo(ROUTES.HOME)}>Главная</li>
                    <li onClick={() => navigateTo(ROUTES.APARTMENTS)}>Номера</li>
                    <li onClick={() => navigateTo(ROUTES.DOCUMENT)}>Документы</li>
                    <li onClick={() => {setIsOpen(false);scrollToFooter()}}>Контакты</li>
                    
                </ul>
                <span 
                    className={`${styles['burger-bar']}`}
                    onClick={() => setIsOpen(!isOpen)}>
                    {isOpen ? "✕" : "☰"}
                </span>
            </nav>

        </div>
    </header>
    </>)
}