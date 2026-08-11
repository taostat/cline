import type { ModelInfo } from "../catalog/types";

/**
 * SayGM (https://saygm.com) frontier models servable over the OpenAI chat
 * completions wire (`POST /v1/chat/completions`).
 *
 * Live-verified against https://api.saygm.com/v1 on 2026-08-07:
 * - Only models advertising the `chat.completions` wire shape are listed.
 *   Claude models are served exclusively on the Anthropic wire
 *   (`/v1/messages`, `x-api-key`) and `gpt-5.5-pro` only on `/v1/responses`;
 *   neither works through this provider's OpenAI-compatible chat handler.
 * - Model ids are bare (no `openai/` prefix).
 * - `o3`/`o4-mini` reject a 128k max output (HTTP 400); cap at 100k.
 * - `gpt-5.6-sol` rejects `reasoning_effort` together with tool calls (a SayGM
 *   gateway quirk); its catalog options match upstream OpenAI so the
 *   reasoning UI stays usable; the provider routing layer pins effort to
 *   "none" when tools are present. Other chat models must not get that value.
 *
 * Context/output limits mirror SayGM's upstream lab specs.
 */

const SAYGM_CONTEXT_WINDOW_5_6 = 1_050_000;
const SAYGM_CONTEXT_WINDOW = 1_000_000;
const SAYGM_MAX_OUTPUT = 128_000;
const SAYGM_O_SERIES_MAX_OUTPUT = 100_000;

const SAYGM_GPT_5_6_REASONING_OPTIONS: ModelInfo["reasoningOptions"] = [
	{
		type: "effort",
		values: ["none", "low", "medium", "high", "xhigh", "max"],
	},
];

const SAYGM_GPT_5_REASONING_OPTIONS: ModelInfo["reasoningOptions"] = [
	{
		type: "effort",
		values: ["none", "low", "medium", "high", "xhigh"],
	},
];

const SAYGM_O_SERIES_REASONING_OPTIONS: ModelInfo["reasoningOptions"] = [
	{
		type: "effort",
		values: ["low", "medium", "high"],
	},
];

const SAYGM_FRONT_LINE_CAPABILITIES = [
	"tools",
	"reasoning",
	"prompt-cache",
] as const;

const SAYGM_MINI_CAPABILITIES = ["tools", "reasoning", "prompt-cache"] as const;

export function buildSaygmModels(): Record<string, ModelInfo> {
	return {
		"gpt-5.6-sol": {
			id: "gpt-5.6-sol",
			name: "GPT-5.6 Sol",
			contextWindow: SAYGM_CONTEXT_WINDOW_5_6,
			maxInputTokens: SAYGM_CONTEXT_WINDOW_5_6,
			maxTokens: SAYGM_MAX_OUTPUT,
			capabilities: [...SAYGM_FRONT_LINE_CAPABILITIES],
			reasoningOptions: SAYGM_GPT_5_6_REASONING_OPTIONS,
			family: "gpt-sol",
		},
		"gpt-5.6-luna": {
			id: "gpt-5.6-luna",
			name: "GPT-5.6 Luna",
			contextWindow: SAYGM_CONTEXT_WINDOW_5_6,
			maxInputTokens: SAYGM_CONTEXT_WINDOW_5_6,
			maxTokens: SAYGM_MAX_OUTPUT,
			capabilities: [...SAYGM_FRONT_LINE_CAPABILITIES],
			reasoningOptions: SAYGM_GPT_5_6_REASONING_OPTIONS,
			family: "gpt-luna",
		},
		"gpt-5.6-terra": {
			id: "gpt-5.6-terra",
			name: "GPT-5.6 Terra",
			contextWindow: SAYGM_CONTEXT_WINDOW_5_6,
			maxInputTokens: SAYGM_CONTEXT_WINDOW_5_6,
			maxTokens: SAYGM_MAX_OUTPUT,
			capabilities: [...SAYGM_FRONT_LINE_CAPABILITIES],
			reasoningOptions: SAYGM_GPT_5_6_REASONING_OPTIONS,
			family: "gpt-terra",
		},
		"gpt-5.5": {
			id: "gpt-5.5",
			name: "GPT-5.5",
			contextWindow: SAYGM_CONTEXT_WINDOW,
			maxInputTokens: SAYGM_CONTEXT_WINDOW,
			maxTokens: SAYGM_MAX_OUTPUT,
			capabilities: [...SAYGM_FRONT_LINE_CAPABILITIES],
			reasoningOptions: SAYGM_GPT_5_REASONING_OPTIONS,
			family: "gpt",
		},
		"gpt-5.4": {
			id: "gpt-5.4",
			name: "GPT-5.4",
			contextWindow: SAYGM_CONTEXT_WINDOW,
			maxInputTokens: SAYGM_CONTEXT_WINDOW,
			maxTokens: SAYGM_MAX_OUTPUT,
			capabilities: [...SAYGM_FRONT_LINE_CAPABILITIES],
			reasoningOptions: SAYGM_GPT_5_REASONING_OPTIONS,
			family: "gpt",
		},
		"gpt-5.4-mini": {
			id: "gpt-5.4-mini",
			name: "GPT-5.4 mini",
			contextWindow: SAYGM_CONTEXT_WINDOW,
			maxInputTokens: SAYGM_CONTEXT_WINDOW,
			maxTokens: SAYGM_MAX_OUTPUT,
			capabilities: [...SAYGM_MINI_CAPABILITIES],
			reasoningOptions: SAYGM_GPT_5_REASONING_OPTIONS,
			family: "gpt-mini",
		},
		"gpt-5.4-nano": {
			id: "gpt-5.4-nano",
			name: "GPT-5.4 nano",
			contextWindow: SAYGM_CONTEXT_WINDOW,
			maxInputTokens: SAYGM_CONTEXT_WINDOW,
			maxTokens: SAYGM_MAX_OUTPUT,
			capabilities: [...SAYGM_MINI_CAPABILITIES],
			reasoningOptions: SAYGM_GPT_5_REASONING_OPTIONS,
			family: "gpt-nano",
		},
		o3: {
			id: "o3",
			name: "o3",
			contextWindow: SAYGM_CONTEXT_WINDOW,
			maxInputTokens: SAYGM_CONTEXT_WINDOW,
			maxTokens: SAYGM_O_SERIES_MAX_OUTPUT,
			capabilities: [...SAYGM_FRONT_LINE_CAPABILITIES],
			reasoningOptions: SAYGM_O_SERIES_REASONING_OPTIONS,
			family: "o",
		},
		"o4-mini": {
			id: "o4-mini",
			name: "o4-mini",
			contextWindow: SAYGM_CONTEXT_WINDOW,
			maxInputTokens: SAYGM_CONTEXT_WINDOW,
			maxTokens: SAYGM_O_SERIES_MAX_OUTPUT,
			capabilities: [...SAYGM_FRONT_LINE_CAPABILITIES],
			reasoningOptions: SAYGM_O_SERIES_REASONING_OPTIONS,
			family: "o-mini",
		},
	};
}
