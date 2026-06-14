"use client";
import React, { useState } from "react";

export default function CheckoutButton() {
  const [loading, setLoading] = useState(false);

  const handleCheckout = () => {
    setLoading(true);
    // Simulate routing to a secure checkout gateway
    setTimeout(() => {
      alert("AuraStone Checkout Protocol\n\nRouting to Secure Stripe Payment Gateway...");
      setLoading(false);
    }, 800);
  };

  return (
    <button 
      onClick={handleCheckout} 
      disabled={loading}
      className={`btn-luxury w-full text-center py-5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-clay ${loading ? "opacity-80" : ""}`}
      aria-label="Purchase The Complete AuraStone Set"
    >
      {loading ? "Securing Session..." : "Complete Purchase"}
    </button>
  );
}
