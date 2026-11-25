export const supportTiersData = [
  {
    id: "tree-nursery",
    name: "Native Tree Nursery Sponsor",
    amount: "₦50,000",
    equivalent: "~$35 USD",
    impact: "Funds 500 indigenous seedlings (bush mango, ebony, mahogany) for degraded corridor restoration.",
    deliverables: [
      "Germination supplies for village nursery cooperatives",
      "Field tools, potting soil, and shade netting",
      "Seedling distribution to smallholder forest families",
      "Digital certificate of rainforest restoration"
    ],
    highlighted: false,
    cta: "Sponsor Seedlings"
  },
  {
    id: "equip-eco-guard",
    name: "Equip an Eco-Guard Patrol Unit",
    amount: "₦150,000",
    equivalent: "~$100 USD",
    impact: "Fully kits an indigenous community Eco-Guard for 6 months of active rainforest surveillance.",
    deliverables: [
      "Heavy-duty jungle patrol boots and rain gear",
      "GPS tracker, field compass, and high-lumen solar torch",
      "Medical first-aid supplies and snake-bite kit",
      "Quarterly field surveillance report & GPS logs"
    ],
    highlighted: true,
    cta: "Equip an Eco-Guard"
  },
  {
    id: "agro-processing",
    name: "Women Agro-Processing Enterprise",
    amount: "₦500,000",
    equivalent: "~$350 USD",
    impact: "Equips a women's cooperative with modern cassava processing and microcredit capital.",
    deliverables: [
      "Semi-mechanized grating and hydraulic pressing components",
      "Hygiene, food safety, and business bookkeeping training",
      "Seed capital for the revolving community micro-loan fund",
      "Cooperative impact summary and photographic report"
    ],
    highlighted: false,
    cta: "Empower Women Cooperatives"
  }
];

// Backward-compatible alias for existing imports
export const pricingData = supportTiersData.map(item => ({
  name: item.name,
  price: item.amount,
  period: ` (${item.equivalent})`,
  description: item.impact,
  features: item.deliverables,
  highlighted: item.highlighted,
  buttonText: item.cta
}));
