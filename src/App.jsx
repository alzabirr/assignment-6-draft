import React, { useState } from "react";
import { ToastContainer, toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import products from "./data/products.json";
import { productIconGlyphs, productTagTypes } from "./data/productMetadata.js";

const money = (amount) =>
  new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: "USD",
    maximumFractionDigits: 0,
  }).format(amount);

function ProductIcon({ name }) {
  const glyph = productIconGlyphs[name] ?? "✦";
  const iconName = Object.hasOwn(productIconGlyphs, name) ? name : "pen";

  return <span className={`product-icon product-icon--${iconName}`} aria-hidden="true">{glyph}</span>;
}

function ProductCard({ product, inCart, onBuy }) {
  const tagType = productTagTypes.includes(product.tagType) ? product.tagType : "purple";

  return (
    <article className="product-card">
      <div className="product-card__top">
        <ProductIcon name={product.icon} />
        <span className={`product-tag product-tag--${tagType}`}>{product.tag}</span>
      </div>
      <h3>{product.name}</h3>
      <p className="product-card__description">{product.description}</p>
      <ul className="product-features" aria-label={`${product.name} features`}>
        {product.features.map((feature) => <li key={feature}>{feature}</li>)}
      </ul>
      <div className="product-card__bottom">
        <p className="product-price">
          <strong>{money(product.price)}</strong><span>{product.period === "month" ? " / month" : " · one-time"}</span>
        </p>
        <button
          className={`button ${inCart ? "button--selected" : "button--buy"}`}
          type="button"
          onClick={() => onBuy(product)}
          aria-label={`${inCart ? "Add again" : "Buy"} ${product.name} for ${money(product.price)} ${product.period === "month" ? "per month" : "one-time"}`}
        >
          {inCart ? "In cart" : "Buy Now"}
        </button>
      </div>
    </article>
  );
}

function App() {
  const [cart, setCart] = useState([]);
  const [activeView, setActiveView] = useState("products");
  const [mobileNavOpen, setMobileNavOpen] = useState(false);

  const totals = cart.reduce(
    (result, product) => {
      if (product.period === "month") {
        result.monthly += product.price;
      } else {
        result.oneTime += product.price;
      }
      return result;
    },
    { monthly: 0, oneTime: 0 },
  );

  function addToCart(product) {
    if (cart.some((item) => item.id === product.id)) {
      toast.info(`${product.name} is already in your cart.`);
      return;
    }

    setCart((current) => [...current, product]);
    toast.success(`${product.name} added to your cart.`);
  }

  function removeFromCart(product) {
    setCart((current) => current.filter((item) => item.id !== product.id));
    toast.info(`${product.name} removed from your cart.`);
  }

  function completeDemoCheckout() {
    if (cart.length === 0) return;
    setCart([]);
    setActiveView("products");
    toast.success("Demo checkout complete. Your cart was cleared; no payment was processed.");
  }

  return (
    <>
      <a className="skip-link" href="#main-content">Skip to content</a>
      <header className="site-header">
        <nav className="nav wrap" aria-label="Main navigation">
          <a className="wordmark" href="#top" aria-label="DigiTools home">
            <span className="wordmark__mark" aria-hidden="true">D</span>
            <span>Digi<span>Tools</span></span>
          </a>
          <div className="nav__links">
            <a href="#marketplace">Marketplace</a>
            <a href="#how-it-works">How it works</a>
            <a href="#pricing">Pricing</a>
          </div>
          <div className="nav__actions">
            <button
              className={`cart-toggle ${activeView === "cart" ? "cart-toggle--active" : ""}`}
              type="button"
              onClick={() => setActiveView("cart")}
              aria-pressed={activeView === "cart"}
              aria-label={`View cart, ${cart.length} ${cart.length === 1 ? "item" : "items"}`}
            >
              <svg aria-hidden="true" viewBox="0 0 24 24"><path d="M4 5h2l2.1 10.1a2 2 0 0 0 2 1.6h7.6a2 2 0 0 0 1.9-1.4L21 9H7" /><circle cx="10" cy="20" r="1" /><circle cx="18" cy="20" r="1" /></svg>
              <span>Cart</span><span className="cart-count" aria-live="polite">{cart.length}</span>
            </button>
            <a className="button button--nav" href="#marketplace">Explore tools <span aria-hidden="true">↗</span></a>
            <button
              className="mobile-nav-toggle"
              type="button"
              aria-expanded={mobileNavOpen}
              aria-controls="mobile-navigation"
              onClick={() => setMobileNavOpen((open) => !open)}
            >
              <span>{mobileNavOpen ? "Close" : "Menu"}</span>
              <span className="mobile-nav-toggle__icon" aria-hidden="true">{mobileNavOpen ? "×" : "☰"}</span>
            </button>
          </div>
        </nav>
        <nav
          className="mobile-nav-panel"
          id="mobile-navigation"
          aria-label="Mobile navigation"
          hidden={!mobileNavOpen}
        >
          <a href="#marketplace" onClick={() => setMobileNavOpen(false)}>Marketplace</a>
          <a href="#how-it-works" onClick={() => setMobileNavOpen(false)}>How it works</a>
          <a href="#pricing" onClick={() => setMobileNavOpen(false)}>Pricing</a>
        </nav>
      </header>

      <main id="main-content">
        <section className="hero wrap" id="top" aria-labelledby="hero-title">
          <div className="hero__copy">
            <span className="draft-label"><i /> Unverified assignment concept draft</span>
            <h1 id="hero-title">Supercharge Your <span>Digital Workflow</span></h1>
            <p className="hero__intro">
              Discover hand-picked digital tools to help you create better, work
              smarter, and make more room for the ideas that matter.
            </p>
            <div className="hero__actions">
              <a className="button button--primary" href="#marketplace">Explore products <span aria-hidden="true">↗</span></a>
              <a className="text-link" href="#how-it-works">See how it works <span aria-hidden="true">↓</span></a>
            </div>
            <p className="hero__fineprint">Sample marketplace content · No purchase flow is connected</p>
          </div>
          <div className="hero-visual" aria-label="Illustration of digital products and creative tools" role="img">
            <div className="hero-visual__glow" />
            <div className="hero-window">
              <div className="hero-window__head"><span /><span /><span /><b>your next big idea</b><i>•••</i></div>
              <div className="hero-window__body">
                <span className="hero-window__label">CREATIVE TOOLKIT</span>
                <div className="hero-window__title">Make good<br />things happen.</div>
                <div className="hero-window__tiles">
                  <span><i>✦</i><b>Write</b></span><span><i>▦</i><b>Design</b></span><span><i>⤴</i><b>Launch</b></span>
                </div>
              </div>
            </div>
            <div className="float-card float-card--one"><span>✦</span><div><b>Fresh ideas</b><small>ready to explore</small></div></div>
            <div className="float-card float-card--two"><span>✓</span><div><b>More flow</b><small>less busywork</small></div></div>
            <div className="hero-visual__spark hero-visual__spark--one">✳</div>
            <div className="hero-visual__spark hero-visual__spark--two">✦</div>
          </div>
        </section>

        <section className="stats-band" aria-label="Illustrative marketplace statistics">
          <div className="wrap stats-grid">
            <div><strong>50K<span>+</span></strong><small>Creators inspired</small></div>
            <div><strong>200<span>+</span></strong><small>Digital products</small></div>
            <div><strong>4.9<span>/5</span></strong><small>Community rating</small></div>
            <p>Illustrative figures from an unverified reference — not confirmed marketplace data.</p>
          </div>
        </section>

        <section className="market section-pad" id="marketplace" aria-labelledby="market-title">
          <div className="wrap">
            <div className="section-heading">
              <div>
                <span className="eyebrow">THE DIGITOOLS MARKETPLACE</span>
                <h2 id="market-title">{activeView === "cart" ? "Your cart" : "Tools for your next big thing."}</h2>
                <p>{activeView === "cart" ? "Review your picks. This is a demo cart, not a payment flow." : "Find your next favorite shortcut, template, or creative spark."}</p>
              </div>
              <div className="view-switch" role="group" aria-label="Marketplace view">
                <button
                  type="button"
                  className={activeView === "products" ? "view-switch__active" : ""}
                  onClick={() => setActiveView("products")}
                  aria-pressed={activeView === "products"}
                >
                  Products
                </button>
                <button
                  type="button"
                  className={activeView === "cart" ? "view-switch__active" : ""}
                  onClick={() => setActiveView("cart")}
                  aria-pressed={activeView === "cart"}
                >
                  Cart <span>{cart.length}</span>
                </button>
              </div>
            </div>

            {activeView === "products" ? (
              <div className="product-grid">
                {products.map((product) => (
                  <ProductCard
                    key={product.id}
                    product={product}
                    inCart={cart.some((item) => item.id === product.id)}
                    onBuy={addToCart}
                  />
                ))}
              </div>
            ) : cart.length === 0 ? (
              <div className="empty-cart">
                <span className="empty-cart__icon" aria-hidden="true">⌑</span>
                <h3>Your cart is taking a breather.</h3>
                <p>No products just yet. Explore the collection and add something useful.</p>
                <button className="button button--primary" type="button" onClick={() => setActiveView("products")}>Browse products <span aria-hidden="true">↗</span></button>
              </div>
            ) : (
              <div className="cart-layout">
                <div className="cart-items">
                  {cart.map((product) => (
                    <article className="cart-item" key={product.id}>
                      <ProductIcon name={product.icon} />
                      <div className="cart-item__name"><h3>{product.name}</h3><span>{product.tag}</span></div>
                      <strong className="cart-item__price">{money(product.price)} <small>{product.period === "month" ? "/ month" : "· one-time"}</small></strong>
                      <button
                        className="remove-button"
                        type="button"
                        onClick={() => removeFromCart(product)}
                        aria-label={`Remove ${product.name} from cart`}
                      >
                        Remove
                      </button>
                    </article>
                  ))}
                </div>
                <aside className="cart-summary" aria-labelledby="cart-summary-title">
                  <h3 id="cart-summary-title">Order summary</h3>
                  <div><span>Products ({cart.length})</span><span>{cart.length}</span></div>
                  <div><span>One-time subtotal</span><strong>{money(totals.oneTime)}</strong></div>
                  <div><span>Monthly recurring</span><strong>{money(totals.monthly)} / month</strong></div>
                  <p>Draft price estimates; monthly and one-time amounts are shown separately. No payment is taken.</p>
                  <button className="button button--primary cart-summary__checkout" type="button" onClick={completeDemoCheckout}>
                    Proceed to checkout <span aria-hidden="true">↗</span>
                  </button>
                </aside>
              </div>
            )}
          </div>
        </section>

        <section className="steps section-pad" id="how-it-works" aria-labelledby="steps-title">
          <div className="wrap">
            <div className="section-heading section-heading--center">
              <span className="eyebrow">A FEW SIMPLE STEPS</span>
              <h2 id="steps-title">Good tools. Great momentum.</h2>
              <p>A simple path from browsing to getting started.</p>
            </div>
            <div className="steps-grid">
              <article><span className="step-number">01</span><div className="step-icon" aria-hidden="true">⌕</div><h3>Find your fit</h3><p>Browse practical digital products for your projects and workflow.</p></article>
              <article><span className="step-number">02</span><div className="step-icon" aria-hidden="true">＋</div><h3>Choose your tools</h3><p>Add useful resources to your cart and review your picks.</p></article>
              <article><span className="step-number">03</span><div className="step-icon" aria-hidden="true">↗</div><h3>Make it yours</h3><p>Get inspired to put your next good idea into action.</p></article>
            </div>
          </div>
        </section>

        <section className="pricing section-pad" id="pricing" aria-labelledby="pricing-title">
          <div className="wrap">
            <div className="section-heading section-heading--center">
              <span className="eyebrow">PLANS FOR YOUR PACE</span>
              <h2 id="pricing-title">A little more room to create.</h2>
              <p>Illustrative plans only — details have not been verified.</p>
            </div>
            <div className="pricing-grid">
              <article className="price-card">
                <span className="price-card__label">A place to start</span><h3>Free</h3>
                <p>Explore the marketplace and discover new ideas.</p>
                <div className="price-card__price"><strong>$0</strong><span>/ forever</span></div>
                <a className="button button--price-light" href="#marketplace">Explore products</a>
                <ul><li>Browse digital products</li><li>Discover maker tools</li><li>No payment details</li></ul>
              </article>
              <article className="price-card price-card--featured">
                <span className="price-card__label">A little more</span><span className="popular-label">POPULAR</span><h3>Plus</h3>
                <p>Build a toolkit that keeps your projects moving.</p>
                <div className="price-card__price"><strong>$12</strong><span>/ month</span></div>
                <a className="button button--price-dark" href="#marketplace">Explore products</a>
                <ul><li>Everything in Free</li><li>Monthly creator credit</li><li>New product collections</li></ul>
              </article>
              <article className="price-card">
                <span className="price-card__label">For your studio</span><h3>Pro</h3>
                <p>Make more space for the work you want to do.</p>
                <div className="price-card__price"><strong>$24</strong><span>/ month</span></div>
                <a className="button button--price-light" href="#marketplace">Explore products</a>
                <ul><li>Everything in Plus</li><li>Three monthly credits</li><li>Curated creator picks</li></ul>
              </article>
            </div>
            <p className="pricing-note">Plan names, prices, and benefits are draft placeholders — no subscription is connected.</p>
          </div>
        </section>

        <section className="closing-cta" aria-labelledby="cta-title">
          <div className="wrap closing-cta__inner">
            <div><span className="eyebrow">YOUR NEXT IDEA IS WAITING</span><h2 id="cta-title">Ready to make something great?</h2><p>Find a tool that helps you get there.</p></div>
            <a className="button button--cta" href="#marketplace">Explore the marketplace <span aria-hidden="true">↗</span></a>
            <span className="closing-cta__spark" aria-hidden="true">✳</span>
          </div>
        </section>
      </main>

      <footer className="footer">
        <div className="wrap">
          <div className="footer__main">
            <div className="footer__brand">
              <a className="wordmark wordmark--footer" href="#top"><span className="wordmark__mark" aria-hidden="true">D</span><span>Digi<span>Tools</span></span></a>
              <p>Digital tools for your next big idea.<br />A local assignment concept draft.</p>
            </div>
            <div className="footer__links">
              <div><b>Explore</b><a href="#marketplace">Marketplace</a><a href="#how-it-works">How it works</a></div>
              <div><b>More</b><a href="#pricing">Pricing</a><a href="#top">Back to top ↑</a></div>
            </div>
          </div>
          <div className="footer__bottom">
            <span>© 2026 DigiTools · Draft for review</span>
            <span>Course brief and Figma remain unverified.</span>
          </div>
        </div>
      </footer>
      <ToastContainer
        position="bottom-right"
        autoClose={2800}
        hideProgressBar
        newestOnTop
        closeOnClick
        pauseOnFocusLoss
        draggable
        theme="light"
      />
    </>
  );
}

export default App;
