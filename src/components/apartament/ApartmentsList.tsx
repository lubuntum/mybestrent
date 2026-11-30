import { useEffect, useState } from "react"
import apartmentsData from "../../data/apartaments.json"
import { Apartment } from "../../types/apartment"
import { ApartmentCard } from "./card/ApartmentCard.tsx"
import styles from "../home/home.module.css"
export const ApartmentsList = () => {
    const [apartments, setApartments] = useState<Apartment[]>()
    useEffect(() => {
        setApartments(apartmentsData as Apartment[])
    }, [])

    return (<>
    <div className="container">
        <section className={styles["featured-rooms"]}>
            <div className={styles["section-title"]}>
                <h2>Доступные номера</h2>
            </div>
            <div className={styles["rooms-grid"]}>
                {apartments?.map(room => (
                    <ApartmentCard apartment={room} />
                ))}
            </div>
        </section>
    </div>
    </>)
}