import React, { useState } from "react";

function OnChange() {
  const [name, setName] = useState("Guest");
  const [quantity, setQuantity] = useState(1);
  const [comments, setComments] = useState("");
  const [payment, setPayment] = useState("");
  const [shipping, setShipping] = useState("");

  function handleNameChange(event) {
    setName(event.target.value);
  }

  function handleQuantityChange(event) {
    setQuantity(event.target.value);
  }

  function handleCommentsChange(event) {
    setComments(event.target.value);
  }

  function handlePaymentChange(event) {
    setPayment(event.target.value);
  }

  function handleShippingChange(event) {
    setShipping(event.target.value);
  }

  return (
    <div className="diff">
      <input value={name} onChange={handleNameChange} />
      <p>Name: {name}</p>

      <input
        value={quantity}
        onChange={handleQuantityChange}
        type="number"
      />
      <p>Quantity: {quantity}</p>

      <textarea
        value={comments}
        onChange={handleCommentsChange}
        placeholder="Please enter the comments 😎"
      ></textarea>
      <p>Comments: {comments}</p>

      <select value={payment} onChange={handlePaymentChange}>
        <option value="">Select an option 🤗</option>
        <option value="Visa">Visa✈️</option>
        <option value="Master Card">MasterCard💳</option>
        <option value="Gift Card">GiftCard🧧</option>
      </select>
      <p>Payment: {payment}</p>

      <label>
        <input
          type="radio"
          value="pick up"
          checked={shipping === "pick up"}
          onChange={handleShippingChange}
        />
        Pickup
      </label>
      <label>
        <input
          type="radio"
          value="Delivery"
          checked={shipping === "Delivery"}
          onChange={handleShippingChange}
        />
        Delivery
      </label>
    </div>
  );
}

export default OnChange;
