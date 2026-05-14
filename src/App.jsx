import React, { useEffect, useMemo, useState } from "react";

const categories = [
  "All",
  "Smartphones",
  "Laptops",
  "Tablets",
  "Mobile-accessories",
  "Beauty",
  "Fragrances",
  "Furniture",
  "Groceries",
  "Skin-care"
];

function App() {

  const [products, setProducts] = useState([]);
  const [cart, setCart] = useState([]);
  const [search, setSearch] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("All");
  const [showCart, setShowCart] = useState(false);
  const [showLogin, setShowLogin] = useState(false);
  const [user, setUser] = useState(null);
  const [orderMessage, setOrderMessage] = useState("");

  useEffect(() => {
    fetch("https://dummyjson.com/products?limit=194")
      .then((res) => res.json())
      .then((data) => {
        setProducts(data.products);
      });

    const savedUser = localStorage.getItem("flipkart_user");

    if (savedUser) {
      setUser(JSON.parse(savedUser));
    }

  }, []);

  const filteredProducts = useMemo(() => {

    return products.filter((product) => {

      const matchesSearch = product.title
        .toLowerCase()
        .includes(search.toLowerCase());

      const matchesCategory =
        selectedCategory === "All" ||
        product.category.toLowerCase() === selectedCategory.toLowerCase();

      return matchesSearch && matchesCategory;
    });

  }, [products, search, selectedCategory]);

  const addToCart = (product) => {

    const existing = cart.find((item) => item.id === product.id);

    if (existing) {

      const updatedCart = cart.map((item) =>
        item.id === product.id
          ? { ...item, qty: item.qty + 1 }
          : item
      );

      setCart(updatedCart);

    } else {

      setCart([...cart, { ...product, qty: 1 }]);
    }
  };

  const removeFromCart = (id) => {
    setCart(cart.filter((item) => item.id !== id));
  };

  const totalAmount = cart.reduce(
    (acc, item) => acc + item.price * item.qty,
    0
  );

  const handleLogin = (e) => {

    e.preventDefault();

    const name = e.target.name.value;
    const email = e.target.email.value;

    const newUser = {
      name,
      email
    };

    setUser(newUser);

    localStorage.setItem("flipkart_user", JSON.stringify(newUser));

    setShowLogin(false);
  };

  const logout = () => {
    localStorage.removeItem("flipkart_user");
    setUser(null);
  };

  return (

    <div style={{ background: "#f1f3f6", minHeight: "100vh" }}>

      {/* NAVBAR */}

      <nav
        style={{
          background: "#2874f0",
          padding: "15px 40px",
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          position: "sticky",
          top: 0,
          zIndex: 100
        }}
      >

        <h2 style={{ color: "white" }}>
          NovaKart
        </h2>

        <input
          type="text"
          placeholder="Search for products"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          style={{
            width: "40%",
            padding: "10px",
            border: "none",
            borderRadius: "5px"
          }}
        />

        <div style={{ display: "flex", gap: "20px", color: "white" }}>

          {user ? (
            <>
              <span>
                Hello, {user.name}
              </span>

              <button
                onClick={logout}
                style={{
                  padding: "8px 15px",
                  border: "none",
                  borderRadius: "5px",
                  cursor: "pointer"
                }}
              >
                Logout
              </button>
            </>
          ) : (
            <button
              onClick={() => setShowLogin(true)}
              style={{
                padding: "8px 15px",
                border: "none",
                borderRadius: "5px",
                cursor: "pointer"
              }}
            >
              Login
            </button>
          )}

          <button
            onClick={() => setShowCart(!showCart)}
            style={{
              padding: "8px 15px",
              border: "none",
              borderRadius: "5px",
              cursor: "pointer"
            }}
          >
            Cart ({cart.length})
          </button>

        </div>

      </nav>

      {/* ELECTRONICS SIDEBAR + RIGHT BANNER */}

      <div
        style={{
          display: "flex",
          background: "white",
          padding: "15px",
          gap: "15px"
        }}
      >

        {/* LEFT SIDEBAR */}

        <div
          style={{
            width: "220px",
            minWidth: "220px",
            borderRight: "1px solid #ddd",
            paddingRight: "15px"
          }}
        >

          <h3>
            Categories
          </h3>

          <div
            style={{
              display: "flex",
              flexDirection: "column",
              gap: "10px",
              marginTop: "15px"
            }}
          >

            {categories.map((cat) => (

              <button
                key={cat}
                onClick={() => setSelectedCategory(cat)}
                style={{
                  padding: "10px",
                  border: "none",
                  borderRadius: "6px",
                  cursor: "pointer",
                  textAlign: "left",
                  background:
                    selectedCategory === cat
                      ? "#2874f0"
                      : "#f1f3f6",
                  color:
                    selectedCategory === cat
                      ? "white"
                      : "black",
                  fontWeight: "500"
                }}
              >
                {cat}
              </button>

            ))}

          </div>

        </div>

        {/* RIGHT SIDE BANNER */}

        <div
          style={{
            flex: 1,
            height: "510px",
            borderRadius: "15px",
            overflow: "hidden",
            position: "relative"
          }}
        >

          <img
            src="https://images.unsplash.com/photo-1607082348824-0a96f2a4b9da"
            alt="Shopping Banner"
            style={{
              width: "100%",
              height: "100%",
              objectFit: "cover"
            }}
          />

          <div
            style={{
              position: "absolute",
              top: "20%",
              left: "50px",
              color: "white",
              maxWidth: "450px"
            }}
          >

            <h1
              style={{
                fontSize: "48px",
                marginBottom: "10px"
              }}
            >
              Mega Shopping Sale
            </h1>

            <p
              style={{
                fontSize: "20px",
                marginBottom: "20px"
              }}
            >
              Discover amazing deals on electronics,
              fashion, beauty products and more.
            </p>

            <button
              style={{
                padding: "14px 28px",
                background: "#2874f0",
                color: "white",
                border: "none",
                borderRadius: "8px",
                fontSize: "16px",
                cursor: "pointer",
                fontWeight: "bold"
              }}
            >
              Shop Now
            </button>

          </div>

        </div>

      </div>

      {/* MAIN */}

      <div style={{ display: "flex" }}>

        {/* PRODUCTS */}

        <div
          style={{
            flex: 1,
            padding: "25px",
            display: "grid",
            gridTemplateColumns:
              "repeat(auto-fit,minmax(240px,1fr))",
            gap: "20px"
          }}
        >

          {filteredProducts.map((product) => (

            <div
              key={product.id}
              style={{
                background: "white",
                borderRadius: "10px",
                padding: "15px",
                transition: "0.3s",
                boxShadow:
                  "0 2px 10px rgba(0,0,0,0.08)",
                display: "flex",
                flexDirection: "column",
                justifyContent: "space-between",
                minHeight: "500px"
              }}
            >

              <img
                src={product.thumbnail}
                alt={product.title}
                style={{
                  width: "100%",
                  height: "220px",
                  objectFit: "cover",
                  borderRadius: "10px"
                }}
              />

              <h3 style={{ marginTop: "12px" }}>
                {product.title}
              </h3>

              <p
                style={{
                  color: "#555",
                  fontSize: "14px"
                }}
              >
                {product.description.slice(0, 70)}...
              </p>

              <h2 style={{ color: "green" }}>
                ₹ {product.price}
              </h2>

              <p>
                ⭐ {product.rating}
              </p>

              <button
                onClick={() => addToCart(product)}
                style={{
                  width: "100%",
                  padding: "10px",
                  background: cart.some(
                    (item) => item.id === product.id
                  )
                    ? "green"
                    : "#fb641b",
                  color: "white",
                  border: "none",
                  borderRadius: "6px",
                  cursor: "pointer",
                  marginTop: "auto",
                  fontWeight: "bold"
                }}
              >
                {cart.some(
                  (item) => item.id === product.id
                )
                  ? "✔ Added To Cart"
                  : "🛒 Add To Cart"}
              </button>

            </div>

          ))}

        </div>


        {/* CART */}

        {showCart && (

          <div
            style={{
              width: "350px",
              background: "white",
              padding: "20px",
              borderLeft: "1px solid #ddd",
              height: "calc(100vh - 70px)",
              overflowY: "auto",
              position: "sticky",
              top: "70px"
            }}
          >

            <h2>
              Shopping Cart
            </h2>

            {cart.length === 0 && (
              <p>
                Cart is empty
              </p>
            )}

            {cart.map((item) => (

              <div
                key={item.id}
                style={{
                  display: "flex",
                  gap: "10px",
                  marginTop: "20px",
                  borderBottom: "1px solid #ddd",
                  paddingBottom: "10px"
                }}
              >

                <img
                  src={item.thumbnail}
                  alt={item.title}
                  style={{
                    width: "70px",
                    height: "70px",
                    objectFit: "cover"
                  }}
                />

                <div>

                  <h4>
                    {item.title}
                  </h4>

                  <p>
                    Qty: {item.qty}
                  </p>

                  <p>
                    ₹ {item.price}
                  </p>

                  <button
                    onClick={() => removeFromCart(item.id)}
                    style={{
                      background: "red",
                      color: "white",
                      border: "none",
                      padding: "5px 10px",
                      borderRadius: "5px",
                      cursor: "pointer"
                    }}
                  >
                    Remove
                  </button>

                </div>

              </div>

            ))}

            <h2 style={{ marginTop: "20px" }}>
              Total: ₹ {totalAmount.toFixed(2)}
            </h2>
            <button
              onClick={() => {

                if (cart.length === 0) {

                  setOrderMessage("⚠ Please select items first");

                  return;
                }

                setOrderMessage("✅ Order Placed Successfully!");

                setCart([]);

              }}
              style={{
                width: "100%",
                padding: "12px",
                background: "green",
                color: "white",
                border: "none",
                borderRadius: "6px",
                marginTop: "15px",
                cursor: "pointer"
              }}
            >
              Proceed To Checkout
            </button>
            {orderMessage && (

              <p
                style={{
                  marginTop: "15px",
                  textAlign: "center",
                  fontWeight: "bold",
                  color:
                    orderMessage.includes("Successfully")
                      ? "green"
                      : "red"
                }}
              >
                {orderMessage}
              </p>

            )}

          </div>

        )}

      </div>

      {/* LOGIN MODAL */}

      {showLogin && (

        <div
          style={{
            position: "fixed",
            inset: 0,
            background: "rgba(0,0,0,0.5)",
            display: "flex",
            justifyContent: "center",
            alignItems: "center"
          }}
        >

          <form
            onSubmit={handleLogin}
            style={{
              background: "white",
              padding: "30px",
              borderRadius: "10px",
              width: "350px",
              display: "flex",
              flexDirection: "column",
              gap: "15px"
            }}
          >

            <h2>
              Login / Register
            </h2>

            <input
              name="name"
              placeholder="Enter Name"
              required
              style={{ padding: "10px" }}
            />

            <input
              name="email"
              type="email"
              placeholder="Enter Email"
              required
              style={{ padding: "10px" }}
            />

            <button
              type="submit"
              style={{
                padding: "12px",
                background: "#2874f0",
                color: "white",
                border: "none",
                borderRadius: "6px",
                cursor: "pointer"
              }}
            >
              Continue
            </button>

            <button
              type="button"
              onClick={() => setShowLogin(false)}
              style={{
                padding: "10px",
                background: "gray",
                color: "white",
                border: "none",
                borderRadius: "6px",
                cursor: "pointer"
              }}
            >
              Close
            </button>

          </form>

        </div>

      )}

    </div>
  );
}

export default App;
