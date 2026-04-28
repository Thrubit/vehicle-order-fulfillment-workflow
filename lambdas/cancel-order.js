exports.handler = async (event) => {
  const order = event.order || event;
  const reason = event.reason || "UNKNOWN_REASON";

  console.log(
    `Cancelling order ${order.orderId || "N/A"} — reason: ${reason}`
  );

  await new Promise((resolve) => {
    setTimeout(() => {
      console.log(
        `Order cancellation recorded: orderId=${order.orderId || "N/A"}, customerId=${order.customerId || "N/A"}, dealerId=${order.dealerId || "N/A"}, reason=${reason}`
      );
      resolve();
    }, 2000);
  });

  return {
    cancelled: true,
    orderId: order.orderId,
    customerId: order.customerId,
    dealerId: order.dealerId,
    reason,
    cancelledAt: new Date().toISOString(),
    message: `Order ${order.orderId || "N/A"} cancelled: ${reason}`
  };
};
