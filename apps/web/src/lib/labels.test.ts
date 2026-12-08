import { describe, expect, it } from "vitest";
import {
	DEFAULT_LABELS,
	hasLabel,
	labelFor,
	labelLabel,
	labelNames,
} from "./labels";

describe("DEFAULT_LABELS", () => {
	it("has the six default names, each with a non-empty color", () => {
		expect(labelNames(DEFAULT_LABELS)).toEqual([
			"bug",
			"enhancement",
			"good first issue",
			"help wanted",
			"question",
			"together",
		]);
		for (const label of DEFAULT_LABELS) {
			expect(label.color.trim()).not.toBe("");
		}
	});
});

describe("labelFor", () => {
	it("finds a label regardless of case or surrounding spaces", () => {
		expect(labelFor(DEFAULT_LABELS, "  BUG  ")?.name).toBe("bug");
		expect(labelFor(DEFAULT_LABELS, "Good First Issue")?.name).toBe(
			"good first issue",
		);
	});

	it("returns undefined for a name that does not exist", () => {
		expect(labelFor(DEFAULT_LABELS, "missing")).toBeUndefined();
	});
});

describe("labelLabel", () => {
	it("prefixes a color that has no hash", () => {
		expect(labelLabel(DEFAULT_LABELS, "bug")).toBe("#d73a4a");
	});

	it("leaves a color that already has a hash unchanged", () => {
		const labels = [{ name: "custom", color: "#123abc", description: "" }];
		expect(labelLabel(labels, "custom")).toBe("#123abc");
	});

	it("returns the fallback color for an unknown name", () => {
		expect(labelLabel(DEFAULT_LABELS, "missing")).toBe("#6b7280");
	});
});

describe("hasLabel", () => {
	it("matches regardless of case or surrounding spaces", () => {
		expect(hasLabel(DEFAULT_LABELS, "  HELP WANTED ")).toBe(true);
	});

	it("returns false for an absent label", () => {
		expect(hasLabel(DEFAULT_LABELS, "missing")).toBe(false);
	});

	it("returns false for an empty or spaces-only name", () => {
		expect(hasLabel(DEFAULT_LABELS, "")).toBe(false);
		expect(hasLabel(DEFAULT_LABELS, "   ")).toBe(false);
	});
});

describe("labelNames", () => {
	it("returns only the names, in the given order", () => {
		const labels = [
			{ name: "second", color: "222222", description: "" },
			{ name: "first", color: "111111", description: "" },
		];
		expect(labelNames(labels)).toEqual(["second", "first"]);
	});
});
