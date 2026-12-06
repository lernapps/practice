import assert from "node:assert/strict";
import { describe, it } from "node:test";
import { stripCodingAgent } from "../scripts/strip-coding-agent.mjs";

describe("stripCodingAgent", () => {
  it("removes a marked paragraph and keeps the text around it", () => {
    assert.equal(stripCodingAgent("Before.\n\n[coding-agent] Run `npx x`.\nMore of it.\n\nAfter."), "Before.\n\nAfter.");
  });
  it("removes a marked list item with its continuation lines, not the next item", () => {
    assert.equal(stripCodingAgent("- keep\n- [coding-agent] drop\n  and this\n- keep too"), "- keep\n- keep too");
  });
  it("reads the marker after a checkbox", () => {
    assert.equal(stripCodingAgent("- [ ] keep\n- [ ] [coding-agent] drop\n      and this\n- [x] keep too"), "- [ ] keep\n- [x] keep too");
  });
  it("removes a marked heading with its section up to the next heading of the same level", () => {
    assert.equal(stripCodingAgent("# A\n\ntext\n\n## [coding-agent] B\n\nrun `npx`\n\n### C\n\nin B\n\n## D\n\nkept"), "# A\n\ntext\n\n## D\n\nkept");
  });
  it("leaves a fenced block and unmarked text alone", () => {
    const text = "```sh\n# [coding-agent] not a heading\n```\n\nPlain `npx` words.";
    assert.equal(stripCodingAgent(text), text);
  });
});
