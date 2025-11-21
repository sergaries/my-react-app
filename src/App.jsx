import { useState, useEffect } from 'react'
import Header from './components/Header.jsx'
import Footer from './components/Footer.jsx'
import Card from './components/Card.jsx'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'

function App() {
  const [count, setCount] = useState(0)
  const [imagePreview, setImagePreview] = useState(null)
  const [imageName, setImageName] = useState('')

  useEffect(() => {
    return () => {
      if (imagePreview) URL.revokeObjectURL(imagePreview)
    }
  }, [imagePreview])

  const handleImageChange = (e) => {
    const file = e.target.files && e.target.files[0]
    if (!file) return
    if (imagePreview) URL.revokeObjectURL(imagePreview)
    const url = URL.createObjectURL(file)
    setImagePreview(url)
    setImageName(file.name)
  }

  const clearImage = () => {
    if (imagePreview) URL.revokeObjectURL(imagePreview)
    setImagePreview(null)
    setImageName('')
    // also reset file input value
    const inp = document.getElementById('imageUpload')
    if (inp) inp.value = ''
  }

  return (
    <>
      <Header />
      <div className="flex justify-center gap-4 mb-4">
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
      <section className="w-full flex justify-center mb-6">
        <div className="w-full max-w-lg bg-white/90 dark:bg-gray-900 border border-dashed border-gray-200 dark:border-gray-700 rounded-lg p-4 shadow-sm">
          <div className="flex items-center justify-between">
            <div>
              <h3 className="text-lg font-semibold text-gray-800 dark:text-gray-100">Загрузить изображение</h3>
              <p className="text-sm text-gray-500">PNG, JPG или GIF — до 5 МБ</p>
            </div>
            <div>
              <input
                id="imageUpload"
                type="file"
                accept="image/*"
                onChange={handleImageChange}
                className="block text-sm text-gray-600 file:mr-4 file:py-2 file:px-4 file:rounded file:border-0 file:bg-blue-600 file:text-white hover:file:bg-blue-700"
              />
            </div>
          </div>

          {imagePreview ? (
            <div className="mt-4 flex flex-col items-center">
              <div className="w-full rounded-md overflow-hidden border bg-gray-50 dark:bg-gray-800 border-gray-100 dark:border-gray-700">
                <img src={imagePreview} alt={imageName || 'preview'} className="w-full h-60 object-cover" />
              </div>
              <div className="mt-3 w-full flex items-center justify-between text-sm text-gray-600">
                <span className="truncate">{imageName}</span>
                <button onClick={clearImage} className="ml-3 inline-flex items-center px-3 py-1.5 rounded bg-red-600 text-white text-sm hover:bg-red-700">Удалить</button>
              </div>
            </div>
          ) : null}
        </div>
      </section>

      <div className="card-container flex flex-wrap justify-center">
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
