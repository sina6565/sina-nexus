type Shot = { id: string; characterId?: string; wardrobeId?: string; sceneId?: string; lightingProfile?: string; camera?: { shot?: string; lensMm?: number; movement?: string } };
type Input = { shots?: Shot[]; rightsSignals?: { sourceKnown?: boolean; consentRecorded?: boolean; brandDetected?: boolean; likenessDetected?: boolean } };
export function analyzeVideo(input: Input) {
  const shots = input.shots ?? [];
  const warnings: string[] = [];
  if (shots.length < 2) warnings.push("Add at least two shots to evaluate continuity.");
  const fields: (keyof Shot)[] = ["characterId", "wardrobeId", "sceneId", "lightingProfile"];
  const consistency = Object.fromEntries(fields.map(field => {
    const values = shots.map(s => s[field]).filter(Boolean);
    const distinct = new Set(values).size;
    return [field, values.length > 0 ? Math.round((1 - (distinct - 1) / Math.max(values.length, 1)) * 100) : null];
  }));
  const rights = input.rightsSignals ?? {};
  const riskFlags = [
    ...(rights.sourceKnown === false ? ["Unknown source/provenance"] : []),
    ...(rights.consentRecorded === false ? ["No recorded consent evidence"] : []),
    ...(rights.brandDetected ? ["Potential third-party brand use"] : []),
    ...(rights.likenessDetected ? ["Potential identifiable likeness; verify authorization"] : [])
  ];
  if (riskFlags.length) warnings.push("Human rights review required before publication.");
  return { module: "video-assurance", shotCount: shots.length, continuityIndicators: consistency, rightsRisk: { flags: riskFlags, status: riskFlags.length ? "human-review-required" : "not-assessed" }, warnings, disclaimer: "Heuristic preflight only; not legal advice, rights clearance, or a guarantee of model consistency." };
}
