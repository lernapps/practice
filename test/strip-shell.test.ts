import assert from "node:assert/strict";
import { describe, it } from "node:test";
import { stripShell } from "../scripts/strip-shell.mjs";

describe("stripShell", () => {
  it("removes a marked paragraph and keeps the text around it", () => {
    assert.equal(stripShell("Before.\n\n[shell] Run `npx x`.\nMore of it.\n\nAfter."), "Before.\n\nAfter.");
  });
  it("removes a marked list item with its continuation lines, not the next item", () => {
    assert.equal(stripShell("- keep\n- [shell] drop\n  and this\n- keep too"), "- keep\n- keep too");
  });
  it("reads the marker after a checkbox", () => {
    assert.equal(stripShell("- [ ] keep\n- [ ] [shell] drop\n      and this\n- [x] keep too"), "- [ ] keep\n- [x] keep too");
  });
  it("removes a marked heading with its section up to the next heading of the same level", () => {
    assert.equal(stripShell("# A\n\ntext\n\n## [shell] B\n\nrun `npx`\n\n### C\n\nin B\n\n## D\n\nkept"), "# A\n\ntext\n\n## D\n\nkept");
  });
  it("leaves a fenced block and unmarked text alone", () => {
    const text = "```sh\n# [shell] not a heading\n```\n\nPlain `npx` words.";
    assert.equal(stripShell(text), text);
  });
});
