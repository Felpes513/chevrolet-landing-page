import ProductCard from "./ProductCard";
import "./PostSale.css";

import molduraOnix from "../../assets/products/moldura-onix.png";
import motorOil0w20 from "../../assets/products/motor-oil-0w20.png";
import motorOil5w30 from "../../assets/products/motor-oil-5w30.png";
import radiatorCoolant from "../../assets/products/ratiator-coolant.png";
import tapetes from "../../assets/products/tapetes.png";
import wheels from "../../assets/products/wheels.png";

function PostSale() {
  const products = [
    {
      name: "Óleo para motor SAE 0W20 API SP Dexos 1 Gen3",
      code: "98553888",
      oldPrice: "R$ 85,96",
      currentPrice: "R$ 77,30",
      unit: "cada",
      image: motorOil0w20,
    },
    {
      name: "Óleo para motor SAE 5W30",
      code: "98553901",
      oldPrice: "R$ 92,90",
      currentPrice: "R$ 79,90",
      unit: "cada",
      image: motorOil5w30,
    },
    {
      name: "Aditivo para radiador rosa 1L",
      code: "19525818",
      oldPrice: "R$ 40,00",
      currentPrice: "R$ 25,00",
      unit: "cada",
      image: radiatorCoolant,
    },
    {
      name: "Jogo de tapetes de carpete Onix Plus",
      code: "26313899",
      oldPrice: "R$ 444,90",
      currentPrice: "R$ 299,99",
      unit: "o jogo",
      image: tapetes,
    },
    {
      name: "Jogo de rodas Chevrolet",
      code: "94756321",
      oldPrice: "R$ 1.299,90",
      currentPrice: "R$ 999,90",
      unit: "o jogo",
      image: wheels,
    },
    {
      name: "Moldura Chevrolet Onix",
      code: "52187436",
      oldPrice: "R$ 189,90",
      currentPrice: "R$ 139,90",
      unit: "cada",
      image: molduraOnix,
    },
  ];

  return (
    <section id="pos-venda" className="post-sale light-section">
      <div className="post-sale__container">
        <div className="post-sale__intro">
          <span>PÓS-VENDA</span>
          <h2>Produtos e acessórios para o seu Chevrolet</h2>
          <p>
            Encontre itens de manutenção, peças, acessórios e produtos para
            manter o seu Chevrolet sempre em ótimo estado.
          </p>
        </div>

        <div className="post-sale__grid">
          {products.map((product) => (
            <ProductCard key={product.code} product={product} />
          ))}
        </div>
      </div>
    </section>
  );
}

export default PostSale;