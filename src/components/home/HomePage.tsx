import styles from "./home.module.css"
import apartmentsData  from "../../data/apartaments.json"
import {Apartment} from "../../types/apartment.ts"
import { ApartmentCard } from "../apartament/card/ApartmentCard.tsx"
import { AmenitiestCard } from "./amenitiest/AmenitiestCard.jsx"
import { useEffect, useState } from "react"
import { Banner } from "./banner/Banner.tsx"
export const HomePage = () => {
    const [apartments, setApartments] = useState<Apartment[]>([])
    useEffect(()=>{
        setApartments(apartmentsData as Apartment[])
    }, [])
    return (
        <>
        <main>
            <Banner />
            <div className="container">
                    <AmenitiestCard/>
                    
                    <section className={styles["featured-rooms"]}>
                        <div className={styles["section-title"]}>
                            <h2>Доступные номера</h2>
                        </div>
                        <div className={styles["rooms-grid"]}>
                            {apartments.map(room => (
                                <ApartmentCard apartment={room} />
                            ))}
                        </div>
                    </section>
                
            </div>
        </main>
        
        </>
    )
}