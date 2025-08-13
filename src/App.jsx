import ProductCard from './components/ProductCard.jsx'
import './styles/app.css'

export default function App() {
  const productData = [
    {
      id: 0,
      imgSrc: "/SG-S25-Ultra.png",
      name: "Samsung Galaxy S25 Ultra",
      price: "₱53,999.00",
      description: 'Flagship performance meets pro-grade cameras. Stunning 6.9" AMOLED display, powerful Snapdragon 8 Elite chip, and built-in S Pen.'
    },
    {
      id: 1,
      imgSrc: "/SG-S22-Ultra-5g.png",
      name: "Samsung Galaxy S22 Ultra 5G",
      price: "₱23,999.00",
      description: "Flagship power with built-in S Pen, pro-grade quad cameras, stunning 6.8″ AMOLED display, and fast 5G performance."
    },
    {
      id: 2,
      imgSrc: "/Infinix-GT30-Pro.png",
      name: "Infinix GT 30 Pro",
      price: "₱23,999.00",
      description: "Gaming beast with 6.78″ 144Hz AMOLED, Dimensity 8350 Ultimate, RGB GT Triggers, and 5,500mAh battery with wired & wireless charging."
    },
    {
      id: 3,
      imgSrc: "/Infinix-GT20-Pro.png",
      name: "Infinix GT 20 Pro",
      price: "₱15,999.00",
      description: "Next-level gaming power: 144Hz AMOLED, Dimensity 8200 Ultimate, OIS 108MP cam, RGB Mecha Loop LED, and fast 45W charge."
    },
    {
      id: 4,
      imgSrc: "/Oppo-Reno14.png",
      name: "Oppo Reno 14",
      price: "₱25,999.00",
      description: 'Sleek and powerful with a 6.59″ AMOLED display, Dimensity 8350, 50MP AI cameras, and 6,000mAh battery with 80W SUPERVOOC charging.'
    },
    {
      id: 5,
      imgSrc: "/Oppo-Find-X8-Ultra.png",
      name: "Oppo Find X8 Ultra",
      price: "₱61,999.00",
      description: "Flagship display, Snapdragon 8 Elite, Hasselblad penta-camera with periscope zoom, and 6,100mAh battery with fast wired/wireless charging."
    },
  ]

  const items = productData.map(product => <ProductCard key={product.id} productData={product} />)

  return (
    <>
      <div className='products-container'>
        {items}
      </div>
    </>
  )
}
