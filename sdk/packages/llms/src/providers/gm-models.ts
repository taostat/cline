import type { ModelInfo } from "../catalog/types";

/**
 * gm (https://saygm.com) frontier models servable over the OpenAI chat
 * completions wire (`POST /v1/chat/completions`).
 *
 * Live-verified against https://api.saygm.com/v1 on 2026-08-07:
 * - Only models advertising the `chat.completions` wire shape are listed.
 *   Claude models are served exclusively on the Anthropic wire
 *   (`/v1/messages`, `x-api-key`) and `gpt-5.5-pro` only on `/v1/responses`;
 *   neither works through this provider's OpenAI-compatible chat handler.
 * - Model ids are bare (no `openai/` prefix).
 * - `o3`/`o4-mini` reject a 128k max output (HTTP 400); cap at 100k.
 * - `gpt-5.6-sol` rejects `reasoning_effort` together with tool calls (a gm
 *   gateway quirk); its catalog options match upstream OpenAI so the
 *   reasoning UI stays usable, but tool-calling users should pin effort to
 *   "none". Conversely, "none" is rejected by the other chat models.
 *
 * Context/output limits mirror gm's upstream lab specs (gm is an upstream
 * passthrough). Prices are USD per 1M tokens from gm's live `/v1/models`
 * response (input / output / cache-read); gm publishes no cache-write price
 * for these models.
 */

const GM_CONTEXT_WINDOW_5_6 = 1_050_000;
const GM_CONTEXT_WINDOW = 1_000_000;
const GM_MAX_OUTPUT = 128_000;
const GM_O_SERIES_MAX_OUTPUT = 100_000;

const GM_GPT_5_6_REASONING_OPTIONS: ModelInfo["reasoningOptions"] = [
	{
		type: "effort",
		values: ["none", "low", "medium", "high", "xhigh", "max"],
	},
];

const GM_GPT_5_REASONING_OPTIONS: ModelInfo["reasoningOptions"] = [
	{
		type: "effort",
		values: ["none", "low", "medium", "high", "xhigh"],
	},
];

const GM_O_SERIES_REASONING_OPTIONS: ModelInfo["reasoningOptions"] = [
	{
		type: "effort",
		values: ["low", "medium", "high"],
	},
];

const GM_FRONT_LINE_CAPABILITIES = [
	"images",
	"files",
	"tools",
	"reasoning",
	"structured_output",
	"prompt-cache",
] as const;

const GM_MINI_CAPABILITIES = [
	"images",
	"tools",
	"reasoning",
	"structured_output",
	"prompt-cache",
] as const;

export function buildGmModels(): Record<string, ModelInfo> {
	return {
		"gpt-5.6-sol": {
			id: "gpt-5.6-sol",
			name: "GPT-5.6 Sol",
			contextWindow: GM_CONTEXT_WINDOW_5_6,
			maxInputTokens: GM_CONTEXT_WINDOW_5_6,
			maxTokens: GM_MAX_OUTPUT,
			capabilities: [...GM_FRONT_LINE_CAPABILITIES],
			reasoningOptions: GM_GPT_5_6_REASONING_OPTIONS,
			pricing: { input: 5, output: 30, cacheRead: 0.5 },
			family: "gpt-sol",
		},
		"gpt-5.6-luna": {
			id: "gpt-5.6-luna",
			name: "GPT-5.6 Luna",
			contextWindow: GM_CONTEXT_WINDOW_5_6,
			maxInputTokens: GM_CONTEXT_WINDOW_5_6,
			maxTokens: GM_MAX_OUTPUT,
			capabilities: [...GM_FRONT_LINE_CAPABILITIES],
			reasoningOptions: GM_GPT_5_6_REASONING_OPTIONS,
			pricing: { input: 0.2, output: 1.2, cacheRead: 0.02 },
			family: "gpt-luna",
		},
		"gpt-5.6-terra": {
			id: "gpt-5.6-terra",
			name: "GPT-5.6 Terra",
			contextWindow: GM_CONTEXT_WINDOW_5_6,
			maxInputTokens: GM_CONTEXT_WINDOW_5_6,
			maxTokens: GM_MAX_OUTPUT,
			capabilities: [...GM_FRONT_LINE_CAPABILITIES],
			reasoningOptions: GM_GPT_5_6_REASONING_OPTIONS,
			pricing: { input: 2, output: 12, cacheRead: 0.2 },
			family: "gpt-terra",
		},
		"gpt-5.5": {
			id: "gpt-5.5",
			name: "GPT-5.5",
			contextWindow: GM_CONTEXT_WINDOW,
			maxInputTokens: GM_CONTEXT_WINDOW,
			maxTokens: GM_MAX_OUTPUT,
			capabilities: [...GM_FRONT_LINE_CAPABILITIES],
			reasoningOptions: GM_GPT_5_REASONING_OPTIONS,
			pricing: { input: 5, output: 30, cacheRead: 0.5 },
			family: "gpt",
		},
		"gpt-5.4": {
			id: "gpt-5.4",
			name: "GPT-5.4",
			contextWindow: GM_CONTEXT_WINDOW,
			maxInputTokens: GM_CONTEXT_WINDOW,
			maxTokens: GM_MAX_OUTPUT,
			capabilities: [...GM_FRONT_LINE_CAPABILITIES],
			reasoningOptions: GM_GPT_5_REASONING_OPTIONS,
			pricing: { input: 2.5, output: 15, cacheRead: 0.25 },
			family: "gpt",
		},
		"gpt-5.4-mini": {
			id: "gpt-5.4-mini",
			name: "GPT-5.4 mini",
			contextWindow: GM_CONTEXT_WINDOW,
			maxInputTokens: GM_CONTEXT_WINDOW,
			maxTokens: GM_MAX_OUTPUT,
			capabilities: [...GM_MINI_CAPABILITIES],
			reasoningOptions: GM_GPT_5_REASONING_OPTIONS,
			pricing: { input: 0.75, output: 4.5, cacheRead: 0.075 },
			family: "gpt-mini",
		},
		"gpt-5.4-nano": {
			id: "gpt-5.4-nano",
			name: "GPT-5.4 nano",
			contextWindow: GM_CONTEXT_WINDOW,
			maxInputTokens: GM_CONTEXT_WINDOW,
			maxTokens: GM_MAX_OUTPUT,
			capabilities: [...GM_MINI_CAPABILITIES],
			reasoningOptions: GM_GPT_5_REASONING_OPTIONS,
			pricing: { input: 0.2, output: 1.25, cacheRead: 0.02 },
			family: "gpt-nano",
		},
		o3: {
			id: "o3",
			name: "o3",
			contextWindow: GM_CONTEXT_WINDOW,
			maxInputTokens: GM_CONTEXT_WINDOW,
			maxTokens: GM_O_SERIES_MAX_OUTPUT,
			capabilities: [...GM_FRONT_LINE_CAPABILITIES],
			reasoningOptions: GM_O_SERIES_REASONING_OPTIONS,
			pricing: { input: 2, output: 8, cacheRead: 0.5 },
			family: "o",
		},
		"o4-mini": {
			id: "o4-mini",
			name: "o4-mini",
			contextWindow: GM_CONTEXT_WINDOW,
			maxInputTokens: GM_CONTEXT_WINDOW,
			maxTokens: GM_O_SERIES_MAX_OUTPUT,
			capabilities: [...GM_FRONT_LINE_CAPABILITIES],
			reasoningOptions: GM_O_SERIES_REASONING_OPTIONS,
			pricing: { input: 1.1, output: 4.4, cacheRead: 0.275 },
			family: "o-mini",
		},
	};
}
