function ProductCard({ product }) {
  return (
    <article className="product-card">
      <div className="product-card__image-wrapper">
        <img
          src={product.image}
          alt={product.name}
          className="product-card__image"
        />
      </div>

      <div className="product-card__body">
        <h3 className="product-card__title">{product.name}</h3>

        <div className="product-card__divider" />

        <p className="product-card__code">
          <span className="product-card__dot" />
          Código: {product.code}
        </p>

        <div className="product-card__divider" />

        <div className="product-card__pricing">
          <p className="product-card__old-price">
            DE <span>{product.oldPrice}</span> POR
          </p>

          <p className="product-card__current-price">{product.currentPrice}</p>

          <p className="product-card__unit">{product.unit}</p>
        </div>

        <button type="button" className="product-card__button">
          ESTOU INTERESSADO
        </button>
      </div>
    </article>
  );
}

export default ProductCard;