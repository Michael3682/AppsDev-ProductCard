import '../styles/productcard.css'

export default function ProductCard({ productData }) {
    return (
        <div className="product__container">
            <div className="product-img__container">
                <img className="product-img" src={productData.imgSrc} alt="" />
            </div>
            <div className="product-data__container">
                <h2 className="product-title">{productData.name}</h2>
                <p className="product-description">{productData.description}</p>
                <p className="product-price">{productData.price}</p>
                <button className='product-button' onClick={() => console.log(`You bought ${productData.name}`)}>Buy Now</button>
            </div>
        </div>
    )
}