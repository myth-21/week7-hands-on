import Product from './Product'

function Products() {
  const products = [
    {
      productId: 1,
      name: 'AirPods Pro',
      price: 249,
      brand: 'Apple',
      description:
        'Active noise cancellation with adaptive transparency mode and spatial audio for immersive sound.',
      image: 'https://picsum.photos/seed/airpodspro/400/400',
    },
    {
      productId: 2,
      name: 'Galaxy Watch 6',
      price: 299,
      brand: 'Samsung',
      description:
        'Advanced health monitoring with BioActive sensor, sleep coaching and 40 hour battery life.',
      image: 'https://picsum.photos/seed/galaxywatch/400/400',
    },
    {
      productId: 3,
      name: 'MX Master 3S',
      price: 99,
      brand: 'Logitech',
      description:
        'Ultra-fast scrolling, ergonomic design and near-silent clicks for all-day productivity.',
      image: 'https://picsum.photos/seed/mxmaster/400/400',
    },
    {
      productId: 4,
      name: 'MacBook Air M3',
      price: 1299,
      brand: 'Apple',
      description:
        'Supercharged by M3 chip with 18-hour battery life and a stunning Liquid Retina display.',
      image: 'https://picsum.photos/seed/macbookair/400/400',
    },
    {
      productId: 5,
      name: 'Sony WH-1000XM5',
      price: 349,
      brand: 'Sony',
      description:
        'Industry-leading noise cancellation with 30-hour battery and crystal clear hands-free calling.',
      image: 'https://picsum.photos/seed/sonywh/400/400',
    },
  
  ]
  return (
    <div className="min-h-screen bg-gray-100 p-8">
      <h1 className="text-4xl font-bold text-center mb-10 text-gray-800">
        Tech Products
      </h1>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8">
        {products.map((product) => (
          <Product
            key={product.productId}
            product={product}
          />
        ))}
      </div>
    </div>
  )
}

export default Products