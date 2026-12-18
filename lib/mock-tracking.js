const mocks = [
  {
    id: "7946182530146",
    orderId: "HA482917",
    carrier: "Delhivery",
    current: "delivered",
    expected: null,
    steps: [
      { id: "placed", at: "2026-12-12T10:24:00+05:30", done: true, detail: { en: "Order placed on Haat", hi: "Haat पर ऑर्डर हुआ" } },
      { id: "packed", at: "2026-12-12T16:40:00+05:30", done: true, detail: { en: "Packed at the Bengaluru warehouse", hi: "बेंगलुरु वेयरहाउस में पैक हुआ" } },
      { id: "shipped", at: "2026-12-13T09:15:00+05:30", done: true, detail: { en: "Shipped with Delhivery from Bengaluru hub", hi: "बेंगलुरु हब से Delhivery के साथ शिप हुआ" } },
      { id: "out", at: "2026-12-16T08:10:00+05:30", done: true, detail: { en: "Out for delivery in Indiranagar", hi: "इंदिरानगर में डिलीवरी के लिए निकला" } },
      { id: "delivered", at: "2026-12-16T14:22:00+05:30", done: true, detail: { en: "Delivered to the customer", hi: "ग्राहक को डिलीवर हो गया" } },
    ],
    items: [
      {
        name: "Classic Chanderi Anarkali Set",
        image: "/images/angles/women-suit3-12-1.jpg",
        size: "M",
        qty: 1,
        price: 6700,
      },
    ],
    address: {
      name: "Aarav Sharma",
      lines: ["14, 2nd Cross, Indiranagar", "Bengaluru, Karnataka 560038"],
      phone: "+91 98451 23076",
    },
    payment: { method: "upi", status: "paid", detail: { en: "Paid with UPI", hi: "UPI से भुगतान हो गया" } },
    subtotal: 6700,
    shipping: 0,
    total: 6700,
  },
  {
    id: "1338902746158",
    orderId: "HA593028",
    carrier: "Delhivery",
    current: "out",
    expected: "2026-12-18T18:00:00+05:30",
    steps: [
      { id: "placed", at: "2026-12-15T19:05:00+05:30", done: true, detail: { en: "Order placed on Haat", hi: "Haat पर ऑर्डर हुआ" } },
      { id: "packed", at: "2026-12-16T11:30:00+05:30", done: true, detail: { en: "Packed at the Hyderabad warehouse", hi: "हैदराबाद वेयरहाउस में पैक हुआ" } },
      { id: "shipped", at: "2026-12-17T08:45:00+05:30", done: true, detail: { en: "Shipped with Delhivery from Hyderabad hub", hi: "हैदराबाद हब से Delhivery के साथ शिप हुआ" } },
      { id: "out", at: "2026-12-18T09:12:00+05:30", done: true, detail: { en: "Out for delivery in Banjara Hills", hi: "बंजारा हिल्स में डिलीवरी के लिए निकला" } },
      { id: "delivered", at: null, done: false, detail: { en: "Delivery expected today", hi: "डिलीवरी आज अपेक्षित है" } },
    ],
    items: [
      {
        name: "Modern Matte Weave Two-Piece Suit",
        image: "/images/angles/men-suit2-05-1.jpg",
        size: "40",
        qty: 1,
        price: 3450,
      },
    ],
    address: {
      name: "Meera Iyer",
      lines: ["Flat 6B, Palm Court, Banjara Hills", "Hyderabad, Telangana 500034"],
      phone: "+91 90081 23456",
    },
    payment: { method: "cod", status: "cod", detail: { en: "Cash on delivery", hi: "कैश ऑन डिलीवरी" } },
    subtotal: 3450,
    shipping: 0,
    total: 3450,
  },
  {
    id: "XPR5091837462",
    orderId: "HA604119",
    carrier: "Xpressbees",
    current: "shipped",
    expected: "2026-12-21T20:00:00+05:30",
    steps: [
      { id: "placed", at: "2026-12-16T14:10:00+05:30", done: true, detail: { en: "Order placed on Haat", hi: "Haat पर ऑर्डर हुआ" } },
      { id: "packed", at: "2026-12-17T10:05:00+05:30", done: true, detail: { en: "Packed at the Pune warehouse", hi: "पुणे वेयरहाउस में पैक हुआ" } },
      { id: "shipped", at: "2026-12-17T18:40:00+05:30", done: true, detail: { en: "Shipped with Xpressbees from Pune hub", hi: "पुणे हब से Xpressbees के साथ शिप हुआ" } },
      { id: "out", at: null, done: false, detail: { en: "Reaches the local hub next", hi: "अगला पड़ाव लोकल हब" } },
      { id: "delivered", at: null, done: false, detail: { en: "Expected by 21 Dec", hi: "21 दिसम्बर तक अपेक्षित" } },
    ],
    items: [
      {
        name: "Soft Poplin Formal Shirt",
        image: "/images/angles/men-shirt-08-1.jpg",
        size: "L",
        qty: 1,
        price: 1150,
      },
    ],
    address: {
      name: "Rohan Deshmukh",
      lines: ["221, FC Road, Shivajinagar", "Pune, Maharashtra 411004"],
      phone: "+91 98220 14783",
    },
    payment: { method: "card", status: "paid", detail: { en: "Paid with card · Visa •••• 4412", hi: "कार्ड से भुगतान · Visa •••• 4412" } },
    subtotal: 1150,
    shipping: 0,
    total: 1150,
  },
  {
    id: "80824193765",
    orderId: "HA715230",
    carrier: "Blue Dart",
    current: "packed",
    expected: "2026-12-22T20:00:00+05:30",
    steps: [
      { id: "placed", at: "2026-12-17T21:15:00+05:30", done: true, detail: { en: "Order placed on Haat", hi: "Haat पर ऑर्डर हुआ" } },
      { id: "packed", at: "2026-12-18T11:40:00+05:30", done: true, detail: { en: "Packed and waiting for Blue Dart pickup", hi: "पैक हो गया, Blue Dart पिकअप का इंतज़ार" } },
      { id: "shipped", at: null, done: false, detail: { en: "Pickup scheduled", hi: "पिकअप तय है" } },
      { id: "out", at: null, done: false, detail: { en: "Not out for delivery yet", hi: "अभी डिलीवरी के लिए नहीं निकला" } },
      { id: "delivered", at: null, done: false, detail: { en: "Expected by 22 Dec", hi: "22 दिसम्बर तक अपेक्षित" } },
    ],
    items: [
      {
        name: "Easy Ribbed Cotton Scoop Neck T-Shirt",
        image: "/images/angles/women-tee-09-1.jpg",
        size: "S",
        qty: 2,
        price: 450,
      },
    ],
    address: {
      name: "Ananya Reddy",
      lines: ["House 48, Road No. 36, Jubilee Hills", "Hyderabad, Telangana 500033"],
      phone: "+91 98490 12265",
    },
    payment: { method: "upi", status: "paid", detail: { en: "Paid with UPI", hi: "UPI से भुगतान हो गया" } },
    subtotal: 900,
    shipping: 0,
    total: 900,
  },
  {
    id: "DTDC7482910364",
    orderId: "HA826341",
    carrier: "DTDC",
    current: "delivered",
    expected: null,
    steps: [
      { id: "placed", at: "2026-12-08T12:00:00+05:30", done: true, detail: { en: "Order placed on Haat", hi: "Haat पर ऑर्डर हुआ" } },
      { id: "packed", at: "2026-12-08T18:20:00+05:30", done: true, detail: { en: "Packed at the Delhi warehouse", hi: "दिल्ली वेयरहाउस में पैक हुआ" } },
      { id: "shipped", at: "2026-12-09T07:50:00+05:30", done: true, detail: { en: "Shipped with DTDC from Delhi hub", hi: "दिल्ली हब से DTDC के साथ शिप हुआ" } },
      { id: "out", at: "2026-12-11T09:05:00+05:30", done: true, detail: { en: "Out for delivery in Model Town", hi: "मॉडल टाउन में डिलीवरी के लिए निकला" } },
      { id: "delivered", at: "2026-12-11T16:48:00+05:30", done: true, detail: { en: "Delivered to the customer", hi: "ग्राहक को डिलीवर हो गया" } },
    ],
    items: [
      {
        name: "Classic Cotton Crew Neck T-Shirt",
        image: "/images/angles/men-tee-01-1.jpg",
        size: "M",
        qty: 3,
        price: 200,
      },
    ],
    address: {
      name: "Kabir Singh",
      lines: ["9/14, Model Town", "Delhi 110009"],
      phone: "+91 98104 56721",
    },
    payment: { method: "cod", status: "paid", detail: { en: "Cash collected on delivery", hi: "डिलीवरी पर नकद लिया गया" } },
    subtotal: 600,
    shipping: 0,
    total: 600,
  },
];

const byId = new Map(mocks.map((order) => [order.id.toUpperCase(), { ...order, demo: true }]));

export function findMockTracking(id) {
  return byId.get(String(id || "").trim().toUpperCase()) || null;
}
