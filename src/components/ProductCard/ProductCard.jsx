import { useState } from "react";
import tenis from '../../assets/tenis.png'
import mochila from '../../assets/mochila.png'
import headphone from '../../assets/headphone.png'
import camiseta from '../../assets/camiseta.png'
import "./ProductCard.css";

export default function ProductCard() {
  // dados fakes
  const [produtos] = useState([
    { id: 1, nome: "Tênis Runner", preco: 199.9, img: tenis },
    { id: 2, nome: "Mochila Urban", preco: 149.9, img: mochila },
    { id: 3, nome: "Fone Wireless", preco: 299.9, img: headphone },
    { id: 4, nome: "Camisa Tech",  preco: 89.9,  img: camiseta }
  ]);

  return (
    <>
    {produtos.map((produto, index) =>(
      <article className="Card">
        <img
          className="Card_img"
          src={produto.img}
          alt={produto.nome}
          />
        <div>
          <h1 className="Card_title">{produto.nome}</h1>
        </div>
        <div className="Card_footer">
          <p className="Card_price">R${produto.preco}</p>
          <button className="Card_btn" onClick={() => alert(`Ver mais ${produto.nome}`)}>
            Ver mais
          </button>
        </div>
      </article>
    ))}
    </>
  );
}
