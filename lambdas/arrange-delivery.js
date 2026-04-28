exports.handler = async (event) => {
  const order = event.order || event;
  const production = event.production || {};

  console.log("Arranging delivery for order:", order.orderId);

  const deliveryId = `DEL-${order.orderId || "UNKNOWN"}-${Date.now()}`;
  const estimatedWeeks = production.estimatedCompletionWeeks || 0;

  const deliveryDate = new Date();
  deliveryDate.setDate(deliveryDate.getDate() + (estimatedWeeks * 7) + 7);

  // Assign carrier based on region
  const region = order.deliveryAddress?.state || order.region || "UNKNOWN";
  let carrier = "NATIONAL_TRANSPORT_CO";
  let deliveryMethod = "DEALER_PICKUP";

  if (order.homeDelivery === true) {
    deliveryMethod = "HOME_DELIVERY";
    carrier = "PREMIUM_AUTO_LOGISTICS";
  }

  const deliveryDetails = {
    deliveryId,
    orderId: order.orderId,
    carrier,
    deliveryMethod,
    estimatedDeliveryDate: deliveryDate.toISOString(),
    destinationDealerId: order.dealerId,
    destinationAddress: order.homeDelivery ? order.deliveryAddress : null,
    region,
    trackingEnabled: true
  };

  await new Promise((resolve) => {
    setTimeout(() => {
      console.log(
        `Delivery arranged for order ${order.orderId || "N/A"}: deliveryId=${deliveryId}, carrier=${carrier}, method=${deliveryMethod}, ETA=${deliveryDate.toISOString().split("T")[0]}`
      );
      resolve();
    }, 2000);
  });

  return {
    arranged: true,
    deliveryId,
    carrier,
    deliveryMethod,
    estimatedDeliveryDate: deliveryDetails.estimatedDeliveryDate,
    orderId: order.orderId,
    message: `Delivery arranged via ${carrier} (${deliveryMethod}), estimated: ${deliveryDate.toISOString().split("T")[0]}`
  };
};
