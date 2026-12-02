import { useNavigate } from "react-router"
import { ROUTES } from "../../../AppRoutes"
import "./banner.css"

export const Banner = () => {
    const navigate = useNavigate()
    const scrollToFooter = () => {
        document
            .querySelector("footer")
            ?.scrollIntoView({behavior: "smooth"})
    }
    return (<>
        <section className="banner-section" aria-label="Гостиница Черногорская">
            <div className="container">
                <div className="banner">
                    <img 
                        className="banner-bg"
                        src="/banner.jpg" 
                        alt="Гостиница в Черногорске"
                        loading="eager"
                        fetchPriority="high" />
                    <div className="banner-overlay" aria-hidden="true"/>
                        <span className="banner-ribbon">
                            Более 5 лет принимаем гостей
                        </span>
                    <div className="banner-content">
                        <h1 className="banner-title">
                            Аренда номеров в Черногорске
                        </h1>
                        <p className="banner-subtitle">
                            Уютная гостинница в центре города - комфортные номера
                            с полностью оборудованной кухней и свежим бельем
                        </p>
                        <ul className="banner-highlights">
                            <li>
                                Аренда <strong>от 2000 ₽</strong> за сутки
                            </li>
                            <li>
                                Бронирование номеров <strong>без комиссии и площадок</strong>
                            </li>
                        </ul>
                        <div className="banner-pills">
                            <span className="pill pill-glass">
                                Моментальное 100% бронирование
                            </span>
                            <span className="pill pill-glass">
                                Сервис и клининг высокого стандарта
                            </span>
                            <span className="pill pill-glass">
                                Поддержка 24/7 на весь срок аренды
                            </span>
                            <span className="pill pill-glass">
                                Реальная цена без скрытых платежей
                            </span>
                        </div>
                        <div className="banner-actions">
                            <button 
                                className="btn btn-accent"
                                onClick={() => navigate(ROUTES.APARTMENTS)}>
                                Посмотреть номера
                            </button>
                            <button 
                                className="btn btn-outline"
                                onClick={scrollToFooter}>
                                Связаться с нами
                            </button>
                        </div>
                    </div>

                </div>
            </div>
        </section>
    </>)
}