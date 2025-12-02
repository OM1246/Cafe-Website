import React from 'react';

const Menu = () => {
  return (
    <section id="menu" className="menu">
      <div className="container">
        <div className="section-header">
          <h2>Order Online</h2>
          <div className="divider"></div>
          <p>Handcrafted beverages and delicacies delivered to your table</p>
        </div>
        <div className="order-banner">
          <p>📞 Call us at <strong>(415) 555-0123</strong> to place your order for immediate pickup</p>
          <p>🕒 Orders placed before 3 PM for same-day pickup</p>
        </div>
        <div className="menu-tabs">
          <button className="tab-btn active" data-category="all">All Items</button>
          <button className="tab-btn" data-category="coffee">Coffee</button>
          <button className="tab-btn" data-category="tea">Tea</button>
          <button className="tab-btn" data-category="pastry">Pastries</button>
        </div>
        <div className="menu-grid">
          <div className="menu-item" data-category="coffee">
            <div className="item-3d">
              <div className="item-front">
                <div className="item-image">
                  <img
                    src="https://images.unsplash.com/photo-1514432324607-a09d9b4aefdd?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=600&q=80"
                    alt="Espresso"
                  />
                </div>
                <div className="item-info">
                  <h3>Espresso</h3>
                  <p>Rich and bold single shot</p>
                  <span className="price">$3.50</span>
                  <button className="btn secondary-btn add-to-cart">Add to Cart</button>
                </div>
              </div>
            </div>
          </div>
          <div className="menu-item" data-category="coffee">
            <div className="item-3d">
              <div className="item-front">
                <div className="item-image">
                  <img
                    src="https://th.bing.com/th/id/OIP.-QtLRdvOTeg5e7vZvCBjOAHaE7?w=238&h=180&c=7&r=0&o=7&dpr=1.1&pid=1.7&rm=3"
                    alt="Latte Art"
                  />
                </div>
                <div className="item-info">
                  <h3>Latte Art</h3>
                  <p>Steamed milk with espresso and art</p>
                  <span className="price">$5.00</span>
                  <button className="btn secondary-btn add-to-cart">Add to Cart</button>
                </div>
              </div>
            </div>
          </div>
          <div className="menu-item" data-category="tea">
            <div className="item-3d">
              <div className="item-front">
                <div className="item-image">
                  <img
                    src="https://images.unsplash.com/photo-1597318181409-cf64d0b5d8a2?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=600&q=80"
                    alt="Earl Grey"
                  />
                </div>
                <div className="item-info">
                  <h3>Earl Grey</h3>
                  <p>Classic black tea with bergamot</p>
                  <span className="price">$3.00</span>
                  <button className="btn secondary-btn add-to-cart">Add to Cart</button>
                </div>
              </div>
            </div>
          </div>
          <div className="menu-item" data-category="pastry">
            <div className="item-3d">
              <div className="item-front">
                <div className="item-image">
                  <img
                    src="https://images.unsplash.com/photo-1563729784474-d77dbb933a9e?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=600&q=80"
                    alt="Croissant"
                  />
                </div>
                <div className="item-info">
                  <h3>Croissant</h3>
                  <p>Buttery French pastry</p>
                  <span className="price">$2.75</span>
                  <button className="btn secondary-btn add-to-cart">Add to Cart</button>
                </div>
              </div>
            </div>
          </div>
          <div className="menu-item" data-category="pastry">
            <div className="item-3d">
              <div className="item-front">
                <div className="item-image">
                  <img
                    src="https://img.freepik.com/premium-photo/freshly-baked-blueberry-muffins-with-oat-crumble-topping-natural-wooden-board_667286-4090.jpg"
                    alt="Blueberry Muffin"
                  />
                </div>
                <div className="item-info">
                  <h3>Blueberry Muffin</h3>
                  <p>Freshly baked with wild blueberries</p>
                  <span className="price">$3.25</span>
                  <button className="btn secondary-btn add-to-cart">Add to Cart</button>
                </div>
              </div>
            </div>
          </div>
        </div>
        <div className="checkout-section">
          <button className="btn primary-btn checkout-button">Proceed to Checkout</button>
          <p>📞 Or call us at <strong>(415) 555-0123</strong> to place your order</p>
        </div>
      </div>
    </section>
  );
};

export default Menu;