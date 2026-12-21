/**
 * PARCELRATE – Courier shipping-rate calculator with slabs and zones
 * Case Study No. 29
 *
 * Zone       First 500 g   Each additional 500 g or part
 * LOCAL         ₹40               ₹20
 * STATE         ₹60               ₹30
 * NATIONAL      ₹90               ₹45
 * Express service adds 50%.
 * Volumetric weight (kg) = (L × B × H in cm) / 5000
 * The higher of actual and volumetric weight is charged.
 */

// ---------- Constants (no other global variables) ----------
const SLAB_GRAMS = 500;
const VOLUMETRIC_DIVISOR = 5000;
const EXPRESS_SURCHARGE = 0.5;

// ---------- Zone rates using switch ----------
function getZoneRates(zone) {
  switch (zone) {
    case "LOCAL":
      return { base: 40, extra: 20 };
    case "STATE":
      return { base: 60, extra: 30 };
    case "NATIONAL":
      return { base: 90, extra: 45 };
    default:
      throw new Error("Unknown zone: " + zone);
  }
}

// ---------- Task 3: zone rates using an object lookup ----------
const ZONE_RATES = {
  LOCAL: { base: 40, extra: 20 },
  STATE: { base: 60, extra: 30 },
  NATIONAL: { base: 90, extra: 45 },
};

function getZoneRatesLookup(zone) {
  if (ZONE_RATES.hasOwnProperty(zone)) {
    return ZONE_RATES[zone];
  } else {
    throw new Error("Unknown zone: " + zone);
  }
}

// ---------- Task 4: volumetric weight as an arrow function ----------
const getVolumetricWeight = (dims) => {
  if (!dims) {
    return 0; // no dimensions given
  }
  return (dims.l * dims.b * dims.h) / VOLUMETRIC_DIVISOR;
};

// ---------- Higher of actual and volumetric weight ----------
function getChargeableWeight(actualKg, volumetricKg) {
  if (volumetricKg > actualKg) {
    return volumetricKg;
  } else {
    return actualKg;
  }
}

// ---------- Number of additional 500 g slabs ("or part" → Math.ceil) ----------
function getAdditionalSlabs(chargeableKg) {
  const grams = Math.round(chargeableKg * 1000); // whole grams avoid decimal errors
  if (grams <= SLAB_GRAMS) {
    return 0;
  } else {
    return Math.ceil((grams - SLAB_GRAMS) / SLAB_GRAMS);
  }
}

// ---------- Main function: returns a number ----------
function getShippingCharge(weightKg, zone, dims, express = false) {
  if (weightKg <= 0) {
    throw new Error("Weight must be greater than 0");
  }
  const rates = getZoneRates(zone);
  const chargeableKg = getChargeableWeight(weightKg, getVolumetricWeight(dims));
  let charge = rates.base + getAdditionalSlabs(chargeableKg) * rates.extra;

  if (express) {
    charge = charge + charge * EXPRESS_SURCHARGE;
  }
  return charge;
}

// ---------- Formats the result as a receipt string ----------
function formatReceipt(parcelId, weightKg, zone, express, charge) {
  return (
    "----- PARCELRATE RECEIPT -----\n" +
    "Parcel  : " + parcelId + "\n" +
    "Weight  : " + weightKg + " kg\n" +
    "Zone    : " + zone + "\n" +
    "Service : " + (express ? "EXPRESS" : "STANDARD") + "\n" +
    "Total   : ₹" + charge.toFixed(2) + "\n" +
    "------------------------------"
  );
}

// Export for Node.js (ignored in the browser)
if (typeof module !== "undefined") {
  module.exports = { getShippingCharge, formatReceipt, getZoneRates, getZoneRatesLookup };
}
