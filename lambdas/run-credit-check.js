exports.handler = async (event) => {
  const order = event.order || event;
  const customer = order.customer || {};

  console.log("Running credit check for customer:", order.customerId || customer.customerId);

  let creditScore = customer.creditScore || 0;
  const flags = [];
  let decision = "APPROVED";
  let approvedFinanceAmount = 0;

  if (creditScore === 0) {
    // Simulate a score lookup when not provided
    creditScore = 680;
    flags.push("Credit score estimated — no score provided in request");
  }

  if (creditScore < 580) {
    decision = "DECLINED";
    flags.push("Credit score below minimum threshold of 580");
  } else if (creditScore < 650) {
    decision = "APPROVED_WITH_CONDITIONS";
    flags.push("Higher interest rate applies for scores below 650");
    approvedFinanceAmount = order.vehiclePrice ? order.vehiclePrice * 0.7 : 0;
  } else {
    approvedFinanceAmount = order.vehiclePrice || 0;
  }

  if (customer.existingAutoLoans && customer.existingAutoLoans >= 2) {
    flags.push("Customer has 2 or more existing auto loans");
    if (decision === "APPROVED") {
      decision = "APPROVED_WITH_CONDITIONS";
    }
  }

  const isApproved = decision !== "DECLINED";

  await new Promise((resolve) => {
    setTimeout(() => {
      console.log(
        `Credit check for customer ${order.customerId || customer.customerId || "N/A"}: score ${creditScore}, decision: ${decision}${flags.length > 0 ? `, flags: ${flags.join(" | ")}` : ""}`
      );
      resolve();
    }, 2000);
  });

  return {
    isApproved,
    decision,
    creditScore,
    approvedFinanceAmount,
    flags,
    customerId: order.customerId || customer.customerId,
    orderId: order.orderId,
    message: isApproved
      ? `Credit ${decision}: approved finance amount $${approvedFinanceAmount.toLocaleString()}`
      : "Credit application declined"
  };
};
