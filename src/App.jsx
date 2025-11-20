import { useState } from 'react'
import Header from './components/Header.jsx'
import Footer from './components/Footer.jsx'
import Card from './components/Card.jsx'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'

function App() {
  const [count, setCount] = useState(0)

  return (
    <>
      <Header />
      <div>
        <a href="https://vite.dev" target="_blank">
          <img src={viteLogo} className="logo" alt="Vite logo" />
        </a>
        <a href="https://react.dev" target="_blank">
          <img src={reactLogo} className="logo react" alt="React logo" />
        </a>
      </div>
      <h1>Vite + React</h1>
      <div className="card">
        <button onClick={() => setCount((count) => count + 1)}>
          count is {count}
        </button>
      </div>
      <div className="card-container" style={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'center' }}>
        <Card
          title="iPhone 15 Pro"
          image="https://store.storeimages.cdn-apple.com/4982/as-images.apple.com/is/iphone-15-pro-model-unselect-gallery-1-202309?wid=512&hei=512&fmt=jpeg&qlt=95&.v=1693346855536"
          price={139990}
          description="Флагманский смартфон Apple с камерой 48 Мп и процессором A17 Pro."
        />
        <Card
          title="Samsung Galaxy S24 Ultra"
          image="https://images.samsung.com/is/image/samsung/p6pim/ru/galaxy-s24/gallery/ru-galaxy-s24-ultra-sm-s928bztaser-538678992?$650_519_PNG$"
          price={124990}
          description="Мощный Android-смартфон с 200 Мп камерой и стилусом S Pen."
        />
        <Card
          title="Xiaomi 14 Pro"
          image="https://cdn1.ozone.ru/s3/multimedia-2/6762335850.jpg"
          price={79990}
          description="Быстрый и стильный смартфон с AMOLED-экраном и быстрой зарядкой."
        />
      </div>
      <p className="read-the-docs">
        Click on the Vite and React logos to learn more
      </p>
			<Footer />
    </>
  )
}

export default App
