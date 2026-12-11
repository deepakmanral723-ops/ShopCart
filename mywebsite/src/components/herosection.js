import bags from "../images/shopping.jpg"
import card1 from "../images/card1.jpg"
import card2 from "../images/card2.jpg"
import card3 from "../images/card3.jpg"
import card4 from "../images/card4.jpg"
import p1 from "../images/p1.jpg"
import p2 from "../images/p2.jpg"
import p3 from "../images/p3.jpg"
import p4 from "../images/p4.jpg"
import { Link } from "react-router-dom"

let Swal = require('sweetalert2')



export const Hero = () => {


    const buynow = () => {
        Swal.fire({
            title: "Order confirmed",
            text: "thanks for shopping...",
            icon: "success"
        });

    }

    return (
        <>
            <div className="herosection">
                <div className="container">
                    <div className="row align-items-center">
                        <div className="col-12 col-md-6">
                            <h1 className="tagline">Find something you love<br></br> Discover our latest collection </h1>
                            <div className="herobtn">
                                <button className="shopbtn">Shop now </button>
                                <button className="shopbtn">View more </button>
                            </div>
                        </div>
                        {/* text section end */}

                        <div className="col-12 col-md-6 imgdiv">
                            <img src={bags} className="heroimg"></img>
                        </div>

                    </div>

                </div>

            </div>

            <div className="explore">
                <div className="container ">
                    <h1>shop our collection</h1>
                    <div className="cardsection row g-4">

                        <div className="col-lg-3 col-md-6 ">
                            <Link to="/detail?id=1" style={{ textDecoration: 'none' }}>
                                <div className="card" >
                                    <img src={card1}></img>
                                    <div className="text">
                                        <h5>Everyday styles & essentials</h5>
                                        <button>Discover Bags </button>
                                    </div>
                                </div>
                            </Link>
                        </div>

                        <div className="col-lg-3 col-md-6 ">
                            <Link to="/detail?id=2" style={{ textDecoration: 'none' }}>
                                <div className="card ">
                                    <img src={card2}></img>
                                    <div className="text" >
                                        <h5>Comfort meets style</h5>
                                        <button>shop footwear</button>
                                    </div>
                                </div>
                            </Link>
                        </div>
                        <div className="col-lg-3 col-md-6 ">
                            <Link to="/detail?id=3" style={{ textDecoration: 'none' }}>
                                <div className="card">
                                    <img src={card3}></img>
                                    <div className="text">
                                        <h5>Classic & modern timepieces</h5>
                                        <button>explore watches</button>
                                    </div>
                                </div>
                            </Link>
                        </div>

                        <div className="col-lg-3 col-md-6 ">
                            <Link to="/detail?id=4" style={{ textDecoration: 'none' }}>
                                <div className="card">
                                    <img src={card4}></img>
                                    <div className="text">
                                        <h5>Elegance in every stitch</h5>
                                        <button>accessories</button>
                                    </div>
                                </div>
                            </Link>
                        </div>
                    </div>




                </div>

            </div>


            <section className="featured">
                <div className="container">
                    <h2>Featured products</h2>
                    <p>Our most-loved picks, selected just for you.</p>

                    <div className="row g-4">
                        <div className="col-lg-3 col-md-6">
                            <div className="product-card">
                                <img src={p1} alt="Product" />
                                <div className="product-info">
                                    <h5>Classic Leather Bag</h5>
                                    <p>$89.00</p>
                                    <button onClick={buynow}>Add to cart</button>
                                </div>
                            </div>
                        </div>

                        <div className="col-lg-3 col-md-6">
                            <div className="product-card">
                                <img src={p2} alt="Product" />
                                <div className="product-info">
                                    <h5>Premium Leather Shoes</h5>
                                    <p>$60.00</p>
                                    <button onClick={buynow}>Add to cart</button>
                                </div>
                            </div>
                        </div>

                        <div className="col-lg-3 col-md-6">
                            <div className="product-card">
                                <img src={p3} alt="Product" />
                                <div className="product-info">
                                    <h5>Executive Wrist Watch</h5>
                                    <p>$75.00</p>
                                    <button onClick={buynow}>Add to cart</button>
                                </div>
                            </div>
                        </div>

                        <div className="col-lg-3 col-md-6">
                            <div className="product-card">
                                <img src={p4} alt="Product" />
                                <div className="product-info">
                                    <h5>Signature Leather Accessories</h5>
                                    <p>$45.00</p>
                                    <button onClick={buynow}>Add to cart</button>
                                </div>
                            </div>
                        </div>

                    </div>
                </div>
            </section>

            <section className="why-us">
                <div className="container">
                    <div className="section-heading text-center">
                        <h2>Why shop with us?</h2>
                        <p>Everything you need for a simple and enjoyable shopping experience.</p>
                    </div>

                    <div className="row g-4 mt-3">

                        <div className="col-md-3 col-6">
                            <div className="feature-box">
                                <div className="feature-icon">🚚</div>
                                <h5>Fast Delivery</h5>
                                <p>Quick and reliable delivery right to your doorstep.</p>
                            </div>
                        </div>

                        <div className="col-md-3 col-6">
                            <div className="feature-box">
                                <div className="feature-icon">🔒</div>
                                <h5>Secure Payment</h5>
                                <p>Your payments are protected with secure checkout.</p>
                            </div>
                        </div>

                        <div className="col-md-3 col-6">
                            <div className="feature-box">
                                <div className="feature-icon">↩️</div>
                                <h5>Easy Returns</h5>
                                <p>Simple and hassle-free returns when you need them.</p>
                            </div>
                        </div>

                        <div className="col-md-3 col-6">
                            <div className="feature-box">
                                <div className="feature-icon">💬</div>
                                <h5>Customer Support</h5>
                                <p>We're here to help whenever you need assistance.</p>
                            </div>
                        </div>

                    </div>
                </div>
            </section>







        </>
    )
}