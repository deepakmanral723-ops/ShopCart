
import { useEffect, useState } from "react";
import { useSearchParams } from "react-router-dom";

import card1 from "../images/card1.jpg";
import card2 from "../images/card2.jpg";
import card3 from "../images/card3.jpg";
import card4 from "../images/card4.jpg";

export const Product = () => {
    const [searchParams] = useSearchParams();

    const pr = searchParams.get("id");

    const [product, setProduct] = useState(null);
    const [quantity, setQuantity] = useState(1);

    useEffect(() => {
        show();
    }, [pr]);

    const show = () => {
        if (pr === "1") {
            setProduct({
                name: "Leather Bags",
                price: 40000,
                image: card1,
                rating: 4.5,
                reviews: 124,
                description:
                    "Crafted from premium-quality leather, this bag combines timeless style with everyday functionality. Designed with a sleek and sophisticated look, it offers ample space to keep your essentials organized while adding a touch of elegance to any outfit.",
                features: [
                    "Premium-quality leather",
                    "Spacious interior",
                    "Durable construction",
                    "Elegant modern design",
                    "Perfect for work and travel",
                ],
            });
        } else if (pr === "2") {
            setProduct({
                name: "Leather Shoes",
                price: 18000,
                image: card2,
                rating: 4.6,
                reviews: 98,
                description:
                    "Premium leather shoes crafted for quality, comfort and sophistication. Suitable for everyday wear, office, parties and formal occasions.",
                features: [
                    "Premium-quality leather upper",
                    "Elegant timeless design",
                    "Comfortable all-day fit",
                    "Durable sole",
                    "Good traction",
                ],
            });
        } else if (pr === "3") {
            setProduct({
                name: "Watches",
                price: 8500,
                image: card3,
                rating: 4.4,
                reviews: 76,
                description:
                    "Classic and modern timepieces designed to complement your everyday style.",
                features: [
                    "Premium finish",
                    "Modern design",
                    "Comfortable strap",
                    "Durable construction",
                ],
            });
        } else if (pr === "4") {
            setProduct({
                name: "Leather Accessories",
                price: 3500,
                image: card4,
                rating: 4.3,
                reviews: 64,
                description:
                    "Elegant leather accessories designed to add style and functionality to your everyday life.",
                features: [
                    "Premium leather",
                    "Elegant design",
                    "Durable material",
                    "Perfect everyday accessory",
                ],
            });
        } else {
            setProduct(null);
        }
    };

    const increaseQuantity = () => {
        setQuantity(quantity + 1);
    };

    const decreaseQuantity = () => {
        if (quantity > 1) {
            setQuantity(quantity - 1);
        }
    };

    if (!product) {
        return (
            <div className="container py-5 text-center">
                <h2>Product not found</h2>
            </div>
        );
    }

    return (
        <div className="container py-5">

            {/* Breadcrumb */}
            <p className="text-muted mb-4">
                Home / Collection / {product.name}
            </p>

            {/* Product Section */}
            <div className="row g-5">

                {/* Product Image */}
                <div className="col-lg-6">
                    <div className="product-image">
                        <img
                            src={product.image}
                            alt={product.name}
                            className="img-fluid rounded"
                        />
                    </div>
                </div>

                {/* Product Information */}
                <div className="col-lg-6">

                    <h1 className="mb-3">
                        {product.name}
                    </h1>

                    {/* Rating */}
                    <div className="mb-3">
                        <span className="text-warning">
                            ★★★★★
                        </span>

                        <span className="ms-2 text-muted">
                            {product.rating} ({product.reviews} reviews)
                        </span>
                    </div>

                    {/* Price */}
                    <div className="mb-4">
                        <span className="fs-2 fw-bold">
                            ₹ {product.price.toLocaleString("en-IN")}
                        </span>

                        <span className="text-muted text-decoration-line-through ms-3">
                            ₹ {(product.price + 5000).toLocaleString("en-IN")}
                        </span>

                        <span className="badge bg-danger ms-3">
                            SALE
                        </span>
                    </div>

                    {/* Description */}
                    <p className="text-muted">
                        {product.description}
                    </p>

                    <hr />

                    {/* Quantity */}
                    <div className="mb-4">
                        <h6>Quantity</h6>

                        <div className="d-flex align-items-center">

                            <button
                                className="btn btn-outline-dark"
                                onClick={decreaseQuantity}
                            >
                                -
                            </button>

                            <span className="px-4">
                                {quantity}
                            </span>

                            <button
                                className="btn btn-outline-dark"
                                onClick={increaseQuantity}
                            >
                                +
                            </button>

                        </div>
                    </div>

                    {/* Buttons */}
                    <div className="d-flex gap-3 mb-4">

                        <button className="btn btn-dark btn-lg flex-fill">
                            Add to Cart
                        </button>

                        <button className="btn btn-outline-dark btn-lg flex-fill">
                            Buy Now
                        </button>

                    </div>

                    {/* Benefits */}
                    <div className="product-benefits">

                        <p>✓ Free Delivery</p>
                        <p>✓ Easy 7-Day Returns</p>
                        <p>✓ Secure Payment</p>
                        <p>✓ Premium Quality Product</p>

                    </div>

                </div>
            </div>

            {/* Product Details */}
            <div className="mt-5 pt-5 border-top">

                <h2 className="mb-4">
                    Product Details
                </h2>

                <p className="text-muted">
                    {product.description}
                </p>

                <h4 className="mt-4">
                    Key Features
                </h4>

                <ul>
                    {product.features.map((feature, index) => (
                        <li key={index} className="mb-2">
                            {feature}
                        </li>
                    ))}
                </ul>

            </div>

        </div>
    );
};
