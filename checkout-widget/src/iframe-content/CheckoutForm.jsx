import React from "react";

export default function CheckoutForm() {

  async function pay() {
    await fetch("http://localhost:8000/api/v1/payments", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "Idempotency-Key": Date.now()
      },
      body: JSON.stringify({
        order_id: "sdk_order",
        amount: 1000,
        currency: "INR",
        method: "card"
      })
    });

    alert("Payment Initiated");
  }

  return (
    <div>
      <h2>Gateway Checkout</h2>
      <button onClick={pay}>
        Pay Now
      </button>
    </div>
  );
}