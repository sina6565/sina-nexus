type Variant = { id: string; impressions: number; clicks: number; conversions: number; spend: number; attributedRevenue?: number };
type Input = { variants?: Variant[]; targetLtv?: number; minimumSample?: number };
export function optimizeFmv(input: Input) {
  const minimumSample = input.minimumSample ?? 100;
  const rows = (input.variants ?? []).map(v => {
    const ctr = v.impressions > 0 ? v.clicks / v.impressions : 0;
    const cvr = v.clicks > 0 ? v.conversions / v.clicks : 0;
    const cac = v.conversions > 0 ? v.spend / v.conversions : null;
    const ltvCac = cac && input.targetLtv ? input.targetLtv / cac : null;
    return { id: v.id, ctr, conversionRate: cvr, cac, ltvCac, sampleReady: v.impressions >= minimumSample, warning: v.impressions < minimumSample ? "Insufficient sample; do not declare a winner." : ltvCac !== null && ltvCac < 1 ? "CAC exceeds target LTV." : null };
  });
  return { module: "fmv-optimizer", variants: rows, recommendation: rows.some(r => !r.sampleReady) ? "collect-more-data" : "review-results", disclaimer: "Descriptive decision support only; attribution, incrementality and statistical significance are not established by this prototype." };
}
