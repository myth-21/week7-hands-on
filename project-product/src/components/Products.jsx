import React from "react";
import Product from "./Product";

function Products() {

  const products = [
    {
      productId: 1,
      name: "AirPods Pro",
      price: 249,
      brand: "Apple",
      description: "Active noise cancellation with adaptive transparency mode and spatial audio for immersive sound.",
      image: "https://picsum.photos/seed/airpodspro/400/400"
    },

    {
      productId: 2,
      name: "Galaxy Watch 6",
      price: 299,
      brand: "Samsung",
      description: "Advanced health monitoring with BioActive sensor, sleep coaching and 40 hour battery life.",
      image: "https://picsum.photos/seed/galaxywatch/400/400"
    },

    {
      productId: 3,
      name: "MX Master 3S",
      price: 99,
      brand: "Logitech",
      description: "Ultra-fast scrolling and silent clicks for productivity.",
      image: "https://picsum.photos/seed/mxmaster/400/400"
    },

    {
      productId: 4,
      name: "MacBook Air M3",
      price: 1299,
      brand: "Apple",
      description: "Lightweight laptop with M3 chip and long battery life.",
      image: "https://picsum.photos/seed/macbookair/400/400"
    },

    {
      productId: 5,
      name: "Sony WH-1000XM5",
      price: 349,
      brand: "Sony",
      description: "Wireless headphones with industry-leading noise cancellation.",
      image: "https://picsum.photos/seed/sonywh/400/400"
    }
  ];


  return (
    <div className="min-h-screen bg-gray-100 p-8">

      <h1 className="text-4xl font-bold text-left mb-10">
        Products Page
      </h1>

      <div className="grid grid-cols-1 gap-6 max-w-md">

        {products.map((prod) => (
          <Product
            key={prod.productId}
            product={prod}
          />
        ))}

      </div>

    </div>
  );
}

export default Products;