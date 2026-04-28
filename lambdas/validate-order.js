exports.handler = async (event) => {
  const order = event.order || event;

  console.log("Validating vehicle order:", order.orderId);

  const missingFields = [];
  if (!order.orderId) missingFields.push("orderId");
  if (!order.customerId) missingFields.push("customerId");
  if (!order.vin && !order.modelCode) missingFields.push("vin or modelCode");
  if (!order.dealerId) missingFields.push("dealerId");
  if (!order.orderDate) missingFields.push("orderDate");

  const isValid = missingFields.length === 0;

  await new Promise((resolve) => {
    setTimeout(() => {
      console.log(
        `Validation result for order ${order.orderId || "N/A"}: ${
          isValid ? "VALID" : "INVALID"
        }${!isValid ? `, missing fields: ${missingFields.join(", ")}` : ""}`
      );
      resolve();
    }, 2000);
  });

  return {
    isValid,
    missingFields,
    message: isValid
      ? "Order passed validation"
      : `Missing or invalid fields: ${missingFields.join(", ")}`,
    originalOrder: order
  };
};
