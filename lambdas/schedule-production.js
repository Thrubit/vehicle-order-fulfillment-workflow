exports.handler = async (event) => {
  const order = event.order || event;
  const inventory = event.inventory || {};

  console.log("Scheduling production for order:", order.orderId);

  const allocationSource = inventory.allocationSource || "DEALER_STOCK";
  const estimatedWeeks = inventory.estimatedWeeks || 0;

  const scheduledDate = new Date();
  scheduledDate.setDate(scheduledDate.getDate() + estimatedWeeks * 7);

  const productionOrderId = `PROD-${order.orderId || "UNKNOWN"}-${Date.now()}`;
  const plant = order.modelCode && order.modelCode.startsWith("EV")
    ? "PLANT-ELECTRIC-01"
    : "PLANT-MAIN-03";

  const schedule = {
    productionOrderId,
    orderId: order.orderId,
    plant,
    allocationSource,
    scheduledStartDate: scheduledDate.toISOString(),
    estimatedCompletionWeeks: estimatedWeeks,
    priority: order.isPriority ? "HIGH" : "STANDARD",
    buildSpec: {
      modelCode: order.modelCode,
      trimLevel: order.trimLevel || "BASE",
      color: order.color || "STANDARD",
      addOns: order.addOns || []
    }
  };

  await new Promise((resolve) => {
    setTimeout(() => {
      console.log(
        `Production scheduled for order ${order.orderId || "N/A"}: productionOrderId=${productionOrderId}, plant=${plant}, start=${scheduledDate.toISOString().split("T")[0]}, lead=${estimatedWeeks} weeks`
      );
      resolve();
    }, 2000);
  });

  return {
    scheduled: true,
    productionOrderId,
    plant,
    scheduledStartDate: schedule.scheduledStartDate,
    estimatedCompletionWeeks: estimatedWeeks,
    orderId: order.orderId,
    message: `Production scheduled at ${plant}, estimated completion in ${estimatedWeeks} weeks`
  };
};
