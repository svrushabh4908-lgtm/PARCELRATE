# Case Study No. 29 – PARCELRATE – COURIER SHIPPING-RATE CALCULATOR WITH SLABS AND ZONES

## Screenshot

![Rate calculator with outputs for different weights and zones](screenshots/calculator.png)

## Tech Info

JavaScript if/else, switch, functions, default parameters, return values

## Outcome

Correct shipping rates for all slabs and zones, including boundary weights (0.5 kg and 1.0 kg).

---

## Files

- `src/parcelrate.js` – all functions
- `src/demo.js` – Task 1 (five parcels)
- `tests/test.js` – Task 2 (test table)
- `index.html` – rate calculator page

Run with `node src/demo.js` and `node tests/test.js`, or open `index.html` in a browser.

---

## Task 1 – Five parcels

| Parcel | Weight | Dims (cm) | Zone | Express | Charge |
|---|---|---|---|---|---|
| P-101 | 0.4 kg | – | LOCAL | No | ₹40.00 |
| P-102 | 1.3 kg | – | STATE | No | ₹120.00 |
| P-103 | 2.0 kg | – | NATIONAL | Yes | ₹337.50 |
| P-104 | 0.8 kg | 40×30×20 (vol. 4.8 kg) | LOCAL | No | ₹220.00 |
| P-105 | 5.2 kg | 30×20×10 (vol. 1.2 kg) | NATIONAL | Yes | ₹810.00 |

## Task 2 – Test table

| # | Case | Input | Expected | Actual | Result |
|---|---|---|---|---|---|
| 1 | Exact boundary 0.5 kg | 0.5, LOCAL | 40 | 40 | PASS |
| 2 | Just over 0.5 kg | 0.6, LOCAL | 60 | 60 | PASS |
| 3 | Exact boundary 1.0 kg | 1.0, STATE | 90 | 90 | PASS |
| 4 | Just over 1.0 kg | 1.1, STATE | 120 | 120 | PASS |
| 5 | Express service | 1.2, NATIONAL, express | 270 | 270 | PASS |
| 6 | Volumetric weight higher | 0.8, LOCAL, 40×30×20 | 220 | 220 | PASS |
| 7 | Unknown zone | 1.0, INTERNATIONAL | Error | Error | PASS |
| 8 | Negative weight | -2, LOCAL | Error | Error | PASS |

## Task 3 – switch vs object lookup

```js
// switch
function getZoneRates(zone) {
  switch (zone) {
    case "LOCAL":    return { base: 40, extra: 20 };
    case "STATE":    return { base: 60, extra: 30 };
    case "NATIONAL": return { base: 90, extra: 45 };
    default: throw new Error("Unknown zone: " + zone);
  }
}

// object lookup
const ZONE_RATES = {
  LOCAL:    { base: 40, extra: 20 },
  STATE:    { base: 60, extra: 30 },
  NATIONAL: { base: 90, extra: 45 },
};
function getZoneRatesLookup(zone) {
  if (ZONE_RATES.hasOwnProperty(zone)) {
    return ZONE_RATES[zone];
  } else {
    throw new Error("Unknown zone: " + zone);
  }
}
```

**Comparison:** The object lookup is easier to read because it looks just like the rate card. A new zone is added as one line of data, and the function itself does not change. The switch mixes data with logic and grows with every zone. However, switch is the better choice when each case needs different code, not just different numbers.

## Task 4 – Arrow function

```js
const getVolumetricWeight = (dims) => {
  if (!dims) {
    return 0;
  }
  return (dims.l * dims.b * dims.h) / VOLUMETRIC_DIVISOR;
};
```

**Differences:**
- A normal function declaration is hoisted, so it can be called before the line where it is written. An arrow function stored in a `const` cannot: calling it before its definition gives a `ReferenceError`.
- An arrow function has no `this` of its own, so it should not be used as an object method that needs `this`.
- An arrow function has no `arguments` object and cannot be used with `new`.

---

## Analytical Questions

**Q1. Why should getShippingCharge() return a value rather than print it?**
A returned number can be reused: shown on the billing page, added to a total, saved, or checked in a test. Printing inside the function would only show it once on the console. Returning the value also keeps calculation separate from display, which is handled by `formatReceipt()`.

**Q2. How did you calculate "each additional 500 g or part", and which Math method did you use?**
The weight is first converted to whole grams with `Math.round(kg * 1000)` to avoid decimal errors. If it is 500 g or less, there are no additional slabs. Otherwise additional slabs = `Math.ceil((grams - 500) / 500)`. `Math.ceil` rounds up, so any part of a slab counts as a full slab. For example, 600 g gives 1 slab, 1000 g gives exactly 1 slab and 1100 g gives 2 slabs.

**Q3. What are the main limitations of your solution, and how would you improve it for real-world use?**
- Rates are written into the code. They should be loaded from a file or database so they can be updated without changing code.
- The zone must be chosen manually. It could be found automatically from PIN codes.
- GST and other charges (fuel surcharge, COD, insurance) are not included.
- There is no maximum weight or size limit, and input checking is basic.
