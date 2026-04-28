exports.handler = async (event) => {
  const order = event.order || event;
  const delivery = event.delivery || {};
  const reason = event.notificationReason || "ORDER_CONFIRMED";

  const channel = order.customer?.preferredContact === "SMS" ? "SMS" : "EMAIL";
  const customerId = order.customerId || order.customer?.customerId;

  console.log(
    `Notifying customer ${customerId || "N/A"} for order ${order.orderId || "N/A"} via ${channel}, reason: ${reason}`
  );

  await new Promise((resolve) => {
    setTimeout(() => {
      console.log(
        `Notification dispatched: customerId=${customerId || "N/A"}, orderId=${order.orderId || "N/A"}, channel=${channel}, reason=${reason}, ETA=${delivery.estimatedDeliveryDate || "N/A"}`
      );
      resolve();
    }, 2000);
  });

  return {
    notified: true,
    customerId,
    channel,
    reason,
    orderId: order.orderId,
    deliveryId: delivery.deliveryId || null,
    estimatedDeliveryDate: delivery.estimatedDeliveryDate || null,
    sentAt: new Date().toISOString(),
    message: `Customer ${customerId} notified via ${channel} — ${reason}`
  };
};
