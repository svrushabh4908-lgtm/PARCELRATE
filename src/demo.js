// Task 1 – five different parcels.  Run: node src/demo.js
const { getShippingCharge, formatReceipt } = require("./parcelrate");
const charge1 = getShippingCharge(0.4, "LOCAL");
console.log(formatReceipt("P-101", 0.4, "LOCAL", false, charge1));

const charge2 = getShippingCharge(1.3, "STATE");
console.log(formatReceipt("P-102", 1.3, "STATE", false, charge2));

const charge3 = getShippingCharge(2.0, "NATIONAL", null, true);
console.log(formatReceipt("P-103", 2.0, "NATIONAL", true, charge3));

const charge4 = getShippingCharge(0.8, "LOCAL", { l: 40, b: 30, h: 20 });
console.log(formatReceipt("P-104", 0.8, "LOCAL", false, charge4));

const charge5 = getShippingCharge(5.2, "NATIONAL", { l: 30, b: 20, h: 10 }, true);
console.log(formatReceipt("P-105", 5.2, "NATIONAL", true, charge5));
