# Architecture

The platform is one deployable product surface with two bounded contexts.

- **Shared shell:** navigation, project workspace, user/tenant boundary (future), audit/event stream.
- **API:** versioned HTTP boundary; validates and routes module requests.
- **Video Assurance:** shot/character/wardrobe/scene/lighting continuity indicators; rights-risk flags; human approval gate.
- **FMV Optimizer:** variant-level CTR, conversion rate, CAC and optional LTV/CAC; sample sufficiency warnings.
- **Persistence:** shared project and event tables; module-specific tables retain separate data contracts.

No model provider is hard-wired. Provider adapters should be added behind interfaces after benchmark selection and license review. No user-generated media is stored by this scaffold.
