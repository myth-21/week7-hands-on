function Product({ product }) {

  return (
    <div className="bg-white rounded-2xl shadow-md overflow-hidden hover:scale-105 transition duration-300">

      <img
        src={product.image}
        alt={product.name}
        className="w-full h-60 object-cover"
      />

      <div className="p-5 space-y-3">

        <h2 className="text-xl font-bold text-gray-800">
          {product.name}
        </h2>

        <p className="text-sm text-gray-500 font-medium">
          {product.brand}
        </p>

        <p className="text-gray-600 text-sm leading-relaxed">
          {product.description}
        </p>

        <p className="text-2xl font-bold text-blue-600">
          Price: ₹{product.price}
        </p>

      </div>

    </div>
  );
}

export default Product;