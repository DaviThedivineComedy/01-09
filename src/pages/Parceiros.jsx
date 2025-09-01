import { useState } from "react";
import Adidas from "../assets/Adidas.png"
import jbl from "../assets/jbl.png"
import nike from "../assets/nike.png"

const Parceiros = [
    { id: 1, name: "Adidas", img: Adidas},
    { id: 2, name: "Nike", img: nike},
    { Id: 3, name: "jbl", img: jbl}
];

export default function Parceiros(){
    <>
        {Parceiros.map((parceiro, index) => (
            <article>
                <img
                className="Card_img"
                src={parceiro.img}
                alt={parceiro.name}
                />
                <div>
                   <h3 className="Card_title">{parceiro.name}</h3> 
                </div>
            </article>
        ))}
    </>
};