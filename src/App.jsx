
import { useState } from 'react'
import './App.css'

const BUSINESS_WHATSAPP = '917993631996'

const products = [
  {
    id: 1,
    name: 'Traditional Bridal Necklace',
    price: 2499,
    category: 'Necklaces',
    image: '/images/necklace.jpg',
  },
  {
    id: 2,
    name: 'Gold Jhumka Earrings',
    price: 799,
    category: 'Earrings',
    image: '/images/earrings.jpg',
  },
  {
    id: 3,
    name: 'Antique Gold Bangles',
    price: 1499,
    category: 'Bangles',
    image: '/images/bangles.jpg',
  },
]

function App() {
  const [cart, setCart] = useState([])

  const [customerName, setCustomerName] = useState('')
  const [customerMobile, setCustomerMobile] = useState('')
  const [customerAddress, setCustomerAddress] = useState('')

  // Add product to cart
  const addToCart = (product) => {
    setCart((previousCart) => {
      const existingProduct = previousCart.find(
        (item) => item.id === product.id
      )

      if (existingProduct) {
        return previousCart.map((item) =>
          item.id === product.id
            ? { ...item, quantity: item.quantity + 1 }
            : item
        )
      }

      return [...previousCart, { ...product, quantity: 1 }]
    })
  }

  // Update product quantity
  const updateQuantity = (id, amount) => {
    setCart((previousCart) =>
      previousCart
        .map((item) =>
          item.id === id
            ? { ...item, quantity: item.quantity + amount }
            : item
        )
        .filter((item) => item.quantity > 0)
    )
  }

  // Remove product from cart
  const removeProduct = (id) => {
    setCart((previousCart) =>
      previousCart.filter((item) => item.id !== id)
    )
  }

  // Calculate cart quantity
  const cartCount = cart.reduce(
    (total, item) => total + item.quantity,
    0
  )

  // Calculate total price
  const totalPrice = cart.reduce(
    (total, item) => total + item.price * item.quantity,
    0
  )

  // Send customer order to WhatsApp
  const placeWhatsAppOrder = (event) => {
    event.preventDefault()

    if (cart.length === 0) {
      alert('Your shopping cart is empty!')
      return
    }

    const orderDetails = cart
      .map(
        (item) =>
          `${item.name} x ${item.quantity} = ₹${item.price * item.quantity}`
      )
      .join('\n')

    const message = `Hello Sri Venkateswara One Gram Jewellery!

Customer Name: ${customerName}
Mobile Number: ${customerMobile}
Delivery Address: ${customerAddress}

Order Details:
${orderDetails}

Total: ₹${totalPrice.toLocaleString('en-IN')}

Please confirm my order. Thank you!`

    const whatsappUrl =
      `https://wa.me/${BUSINESS_WHATSAPP}?text=${encodeURIComponent(message)}`

    window.open(whatsappUrl, '_blank', 'noopener,noreferrer')
  }

  // Product enquiry on WhatsApp
  const enquireProduct = (product) => {
    const message = `Hello Sri Venkateswara One Gram Jewellery!

I am interested in:
${product.name}

Price: ₹${product.price.toLocaleString('en-IN')}

Please share more details. Thank you!`

    const whatsappUrl =
      `https://wa.me/${BUSINESS_WHATSAPP}?text=${encodeURIComponent(message)}`

    window.open(whatsappUrl, '_blank', 'noopener,noreferrer')
  }

  return (
    <div className="website">

      {/* Top Bar */}
      <div className="top-bar">
        Welcome to Sri Venkateswara One Gram Jewellery
      </div>

      {/* Header */}
      <header className="header">
        <div className="brand">
          <span className="brand-icon">❖</span>

          <div>
            <h1>SRI VENKATESWARA</h1>
            <p>ONE GRAM JEWELLERY</p>
          </div>
        </div>

        <nav>
          <a href="#home">Home</a>
          <a href="#collections">Collections</a>
          <a href="#about">About Us</a>
          <a href="#contact">Contact</a>
          <a href="#cart">Cart ({cartCount})</a>
        </nav>

        <a href="#collections" className="shop-button">
          Shop Now
        </a>
      </header>

      <main>

        {/* Hero Section */}
        <section className="hero" id="home">
          <div className="hero-content">
            <p className="tagline">
              TRADITION MEETS ELEGANCE
            </p>

            <h2>
              Celebrate Every Moment With Beautiful Jewellery
            </h2>

            <p>
              Discover beautiful traditional one gram gold jewellery
              for weddings, festivals and special occasions.
            </p>

            <a href="#collections" className="gold-button">
              Explore Collections →
            </a>
          </div>

          <div className="hero-decoration">
            <span>✧</span>
            <div className="hero-circle">❖</div>
            <span>✧</span>
            <p>TIMELESS BEAUTY</p>
          </div>
        </section>

        {/* Collections Section */}
        <section className="collections" id="collections">
          <p className="tagline">OUR COLLECTION</p>

          <h2>Discover Our Jewellery</h2>

          <p className="section-description">
            Find the perfect jewellery for every beautiful occasion.
          </p>

          <div className="product-grid">
            {products.map((product) => (
              <div className="product-card" key={product.id}>

                <div className="product-image">
                  <img
                    src={product.image}
                    alt={product.name}
                  />
                </div>

                <div className="product-info">
                  <h3>{product.name}</h3>

                  <p>
                    ₹{product.price.toLocaleString('en-IN')}
                  </p>

                  <button onClick={() => addToCart(product)}>
                    Add to Cart
                  </button>

                  <button onClick={() => enquireProduct(product)}>
                    Enquire on WhatsApp
                  </button>
                </div>

              </div>
            ))}
          </div>
        </section>

        {/* Shopping Cart Section */}
        <section className="cart-section" id="cart">
          <p className="tagline">YOUR SHOPPING BAG</p>

          <h2>My Shopping Cart ({cartCount})</h2>

          {cart.length === 0 ? (
            <p>
              Your shopping cart is empty. Start shopping!
            </p>
          ) : (
            <>
              {cart.map((item) => (
                <div className="cart-item" key={item.id}>

                  <img
                    src={item.image}
                    alt={item.name}
                  />

                  <div className="cart-item-details">
                    <h3>{item.name}</h3>

                    <p>
                      ₹{item.price.toLocaleString('en-IN')}
                    </p>

                    <div className="quantity-controls">

                      <button
                        onClick={() => updateQuantity(item.id, -1)}
                      >
                        −
                      </button>

                      <span>{item.quantity}</span>

                      <button
                        onClick={() => updateQuantity(item.id, 1)}
                      >
                        +
                      </button>

                    </div>

                    <button
                      className="remove-button"
                      onClick={() => removeProduct(item.id)}
                    >
                      Remove
                    </button>
                  </div>

                  <strong>
                    ₹{(item.price * item.quantity).toLocaleString('en-IN')}
                  </strong>

                </div>
              ))}

              {/* Cart Total and Checkout Form */}
              <div className="cart-total">

                <h3>
                  Total: ₹{totalPrice.toLocaleString('en-IN')}
                </h3>

                <form
                  onSubmit={placeWhatsAppOrder}
                  className="checkout-form"
                >

                  <h2>Customer Checkout Details</h2>

                  <label htmlFor="customerName">
                    Customer Name
                  </label>

                  <input
                    id="customerName"
                    type="text"
                    placeholder="Enter your full name"
                    value={customerName}
                    onChange={(e) => setCustomerName(e.target.value)}
                    required
                  />

                  <label htmlFor="customerMobile">
                    Mobile Number
                  </label>

                  <input
                    id="customerMobile"
                    type="tel"
                    placeholder="Enter 10-digit mobile number"
                    value={customerMobile}
                    onChange={(e) => setCustomerMobile(e.target.value)}
                    pattern="[6-9][0-9]{9}"
                    title="Enter a valid 10-digit Indian mobile number"
                    required
                  />

                  <label htmlFor="customerAddress">
                    Delivery Address
                  </label>

                  <textarea
                    id="customerAddress"
                    placeholder="Enter your complete delivery address"
                    value={customerAddress}
                    onChange={(e) => setCustomerAddress(e.target.value)}
                    required
                  />

                  <button type="submit">
                    Continue to WhatsApp Order
                  </button>

                </form>
              </div>
            </>
          )}
        </section>

        {/* About Section */}
        <section className="about" id="about">
          <p className="tagline">OUR STORY</p>

          <h2>Jewellery That Celebrates You</h2>

          <p>
            At Sri Venkateswara One Gram Jewellery, we bring
            traditional beauty and elegant designs together.
            Discover jewellery for your special moments.
          </p>
        </section>

        {/* Contact Section */}
        <section className="contact" id="contact">
          <h2>Visit Our Jewellery Store</h2>

          <p>
            We would love to help you find your favourite design.
          </p>

          <p>
            Contact us for product enquiries and orders.
          </p>
        </section>

      </main>

      {/* Footer */}
      <footer>
        <h3>SRI VENKATESWARA ONE GRAM JEWELLERY</h3>

        <p>Traditional Beauty. Timeless Elegance.</p>

        <p>
          © 2026 Sri Venkateswara Jewellery. All rights reserved.
        </p>
      </footer>

    </div>
  )
}

export default App
