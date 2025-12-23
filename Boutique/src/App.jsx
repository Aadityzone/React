export default function App() {
  const products = [
    {
      id: 1,
      name: "Floral Kurti",
      price: "₹1,499",
      size: "S, M, L",
      fabric: "Cotton",
      img: "https://yashgallery.com/cdn/shop/files/2_7423bd7f-4636-4431-9432-ce6f77f6a8d2.jpg?v=1752068386",
      meeshoLink: "https://www.meesho.com/your-product-link-1",
    },
    {
      id: 2,
      name: "Party Gown",
      price: "₹2,999",
      size: "M, L",
      fabric: "Georgette",
      img: "https://yashgallery.com/cdn/shop/files/2_7423bd7f-4636-4431-9432-ce6f77f6a8d2.jpg?v=1752068386",
      meeshoLink: "https://www.meesho.com/your-product-link-2",
    }, {
      id: 3,
      name: "Designer Saree",
      price: "₹3,499",
      size: "S, M, L",
      fabric: "Cotton",
      img: "https://yashgallery.com/cdn/shop/files/2_7423bd7f-4636-4431-9432-ce6f77f6a8d2.jpg?v=1752068386",
      meeshoLink: "https://www.meesho.com/your-product-link-2",
    },
    {
      id: 4,
      name: "Anarkali Suit",
      price: "₹2,299",
      size: "S, M, L",
      fabric: "Cotton",
      img: "https://yashgallery.com/cdn/shop/files/2_7423bd7f-4636-4431-9432-ce6f77f6a8d2.jpg?v=1752068386",
      meeshoLink: "https://www.meesho.com/your-product-link-2",
    },
    {
      id: 5,
      name: "Casual Dress",
      price: "₹1,199",
      size: "S, M, L",
      fabric: "Cotton",
      img: "https://yashgallery.com/cdn/shop/files/2_7423bd7f-4636-4431-9432-ce6f77f6a8d2.jpg?v=1752068386",
      meeshoLink: "https://www.meesho.com/your-product-link-2",
    },
    {
      id: 6,
      name: "Festive Lehenga",
      price: "₹4,999",
      size: "S, M, L",
      fabric: "Cotton",
      img: "https://yashgallery.com/cdn/shop/files/2_7423bd7f-4636-4431-9432-ce6f77f6a8d2.jpg?v=1752068386",
      meeshoLink: "https://www.meesho.com/your-product-link-2",
    },
  ];

  const openWhatsApp = (product) => {
    const msg = `Hi 👋 I want to order:\n\n🛍️ ${product.name}\n💰 Price: ${product.price}\n\nPlease share details.`;
    window.open(
      `https://wa.me/91XXXXXXXXXX?text=${encodeURIComponent(msg)}`,
      "_blank"
    );
  };

  const openMeesho = (link) => {
    window.open(link, "_blank");
  };

  return (
    <div className="font-sans text-gray-800">

      {/* Offer Banner */}
      <div className="bg-green-600 text-white text-center py-2 text-sm">
        🎉 First Order Offer • Visit Meesho Store for Best Price
      </div>


      {/* Navbar */}
      <header className="sticky top-0 z-50 bg-white shadow-sm">
        <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">

          {/* Left – Brand */}
          <div className="text-2xl font-bold tracking-wide text-pink-600">
            XYZ
          </div>

          {/* Center – Navigation */}
          <nav className="hidden md:flex space-x-8 font-medium text-gray-700">
            <a href="#home" className="hover:text-pink-600 transition">
              Home
            </a>
            <a href="#collections" className="hover:text-pink-600 transition">
              Collections
            </a>
            <a href="#categories" className="hover:text-pink-600 transition">
              Categories
            </a>
            <a href="#contact" className="hover:text-pink-600 transition">
              Contact Us
            </a>
          </nav>

          {/* Right – Icons */}
          <div className="flex items-center space-x-6 text-gray-700 text-xl">

            {/* Search */}
            <button className="hover:text-pink-600 transition">
              🔍
            </button>

            {/* Profile */}
            <button className="hover:text-pink-600 transition">
              👤
            </button>

            {/* Cart */}
            <button className="relative hover:text-pink-600 transition">
              🛒
              <span className="absolute -top-2 -right-3 bg-pink-500 text-white text-xs px-2 rounded-full">
                2
              </span>
            </button>
          </div>
        </div>
      </header>

      <section style={{ padding: "20px" }}>
        <img
          src="https://img.freepik.com/free-vector/boutique-fashion-sale-banner-template_23-2148726937.jpg"
          alt="Boutique Banner"
          style={{
            width: "100%",
            maxHeight: "350px",
            objectFit: "cover",
            borderRadius: "12px"
          }}
        />
      </section>
      {/* Shop */}
      <section className="py-12 bg-gray-50">
        <h2 className="text-2xl font-semibold text-center mb-10">
          👗 Our Collection
        </h2>

        <div className="max-w-6xl mx-auto grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-8 px-4">
          {products.map((p) => (
            <div
              key={p.id}
              className="bg-white rounded-3xl shadow-lg hover:shadow-xl transition duration-300 overflow-hidden"
            >
              <img
                src={p.img}
                alt={p.name}
                className="h-72 w-full object-cover"
              />

              <div className="p-5 text-center">
                <h3 className="text-lg font-semibold">{p.name}</h3>
                <p className="text-pink-600 font-bold mt-1">{p.price}</p>

                {/* Tags */}
                <div className="flex justify-center gap-2 mt-3 text-xs">
                  <span className="bg-gray-100 px-3 py-1 rounded-full">
                    Size: {p.size}
                  </span>
                  <span className="bg-gray-100 px-3 py-1 rounded-full">
                    {p.fabric}
                  </span>
                </div>

                {/* Buttons */}
                <div className="mt-5 space-y-2">
                  <button
                    onClick={() => openMeesho(p.meeshoLink)}
                    className="w-full bg-pink-500 hover:bg-pink-600 text-white py-2 rounded-xl"
                  >
                    Buy on Meesho
                  </button>
                  
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      <section style={{
        background: "#fff0f6",
        padding: "40px 20px",
        marginTop: "20px"
      }}>
        <h2 style={{ textAlign: "center", marginBottom: "20px" }}>
          About Us
        </h2>

        <p style={{
          maxWidth: "800px",
          margin: "0 auto",
          lineHeight: "1.7",
          fontSize: "16px",
          textAlign: "center"
        }}>
          Welcome to <b>Your Boutique Name</b> — where fashion meets comfort.
          We are a home-grown boutique dedicated to bringing you handpicked,
          stylish, and affordable ethnic and western wear. Every piece in our
          collection is chosen with care to ensure premium quality, perfect
          fitting, and modern designs.
          <br /><br />
          Our mission is simple: to help you feel confident and beautiful in
          what you wear. Whether it’s daily wear, festive outfits, or special
          occasions, we believe fashion should be effortless and accessible to
          everyone.
          <br /><br />
          Thank you for supporting our small business. 💖
        </p>
      </section>

    <div
        onClick={openWhatsApp}
        style={{
          position: "fixed",
          right: "20px",
          bottom: "20px",
          width: "60px",
          height: "60px",
          background: "#25D366",
          borderRadius: "50%",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          cursor: "pointer",
          boxShadow: "0 4px 12px rgba(0,0,0,0.3)",
          zIndex: 1000
        }}
      >
        <img
          src="https://upload.wikimedia.org/wikipedia/commons/6/6b/WhatsApp.svg"
          alt="WhatsApp"
          style={{ width: "32px", height: "32px" }}
        />
      </div>

      {/* Footer */}
      <footer className="bg-gray-900 text-white text-center py-4 text-sm">
        © 2025 Your Boutique Name • Powered by Meesho
      </footer>
    </div>
  );
}
