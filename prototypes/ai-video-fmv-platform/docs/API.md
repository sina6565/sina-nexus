# API contract (v1)

All endpoints return JSON.

## GET /health
Returns service health and version.

## GET /api/v1/modules
Returns registered modules and their prototype status.

## POST /api/v1/video-assurance/analyze
Input: `{ "shots": [{ "id": "s1", "characterId": "hero", "wardrobeId": "look-a" }], "rightsSignals": { "sourceKnown": true, "consentRecorded": true } }`
Returns continuity indicators, rights-risk flags, warnings and a non-clearance disclaimer.

## POST /api/v1/fmv/optimize
Input: `{ "targetLtv": 40, "minimumSample": 100, "variants": [{ "id": "A", "impressions": 1000, "clicks": 50, "conversions": 4, "spend": 80 }] }`
Returns CTR, conversion rate, CAC, optional LTV/CAC and sample warnings. It does not claim statistical significance or causal lift.
