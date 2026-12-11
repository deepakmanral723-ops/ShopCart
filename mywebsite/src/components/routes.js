import { Routes, Route } from "react-router-dom"
import { Header } from "./header"
import { Hero } from "./herosection"

import { Footer } from "./footer"
import { Contactus } from "./contactus"
import { Product } from "./allproduct"
export const Rout = () => {

    return (
        <>
            <Routes>

                <Route path="/" element={<Hero></Hero>}></Route>
                <Route path="/detail" element={<Product></Product>}></Route>
                <Route path="/contact" element={<Contactus></Contactus>}></Route>
            </Routes>

        </>

    )
}