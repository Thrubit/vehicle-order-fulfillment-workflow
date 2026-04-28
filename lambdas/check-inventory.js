exports.handler = async (event) => {
  const order = event.order || event;

  console.log("Checking inventory for order:", order.orderId, "model:", order.modelCode || order.vin);

  let availabilityStatus = "AVAILABLE";
  let allocationSource = "DEALER_STOCK";
  let estimatedWeeks = 0;
  const notes = [];

  // Simulate inventory logic based on model code and trim level
  if (order.trimLevel === "PREMIUM" || order.trimLevel === "SPORT") {
    allocationSource = "FACTORY_ORDER";
    estimatedWeeks = 8;
    notes.push("Premium/Sport trim requires factory allocation");
  }

  if (order.color === "CUSTOM") {
    estimatedWeeks = Math.max(estimatedWeeks, 12);
    notes.push("Custom colour requires extended production lead time");
  }

  if (order.addOns && order.addOns.length > 3) {
    estimatedWeeks = Math.max(estimatedWeeks, 10);
    notes.push("High add-on count routed to factory build");
    allocationSource = "FACTORY_ORDER";
  }

  const isAvailable = availabilityStatus === "AVAILABLE";

  await new Promise((resolve) => {
    setTimeout(() => {
      console.log(
        `Inventory check for order ${order.orderId || "N/A"}: ${availabilityStatus}, source: ${allocationSource}, estimated lead time: ${estimatedWeeks} weeks${notes.length > 0 ? ` — notes: ${notes.join("; ")}` : ""}`
      );
      resolve();
    }, 2000);
  });

  return {
    isAvailable,
    availabilityStatus,
    allocationSource,
    estimatedWeeks,
    notes,
    orderId: order.orderId,
    modelCode: order.modelCode,
    message: isAvailable
      ? `Vehicle available via ${allocationSource}, lead time: ${estimatedWeeks} weeks`
      : "Vehicle is not currently available"
  };
};
