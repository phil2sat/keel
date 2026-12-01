import { describe, expect, it } from "vitest";
import { THINKING_PRESET_PROFILES } from "../../web/src/thinking-levels.js";

describe("Inkling 2 Mini chat-template preset", () => {
	it("sends reasoning_effort and bans the thinking token only at off", () => {
		const profile = THINKING_PRESET_PROFILES.find((item) => item.id === "inkling2-mini-chat-template");

		expect(profile).toBeDefined();
		expect(profile?.thinkingFormat).toBe("chat-template");
		expect(profile?.chatTemplateKwargs).toEqual({
			enable_thinking: { $var: "thinking.enabled", omitWhenOff: true },
			reasoning_effort: { $var: "thinking.effort" },
		});
		expect(profile?.map).toEqual({
			off: "none",
			minimal: "minimal",
			low: "low",
			medium: "medium",
			high: "high",
			xhigh: "xhigh",
			max: "max",
		});
		expect(profile?.samplingParamsByThinkingLevel).toEqual({
			off: { logit_bias: [[200008, false]] },
		});
		// No static body: a fixed logit_bias would also block reasoning at higher levels.
		expect(profile?.customExtraBody).toBeUndefined();
	});
});
