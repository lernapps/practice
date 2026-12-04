// Unit tests for browser-safe in-memory ZIP inspection and unpacking (actions/lib/zip-core.ts) and store helpers.
import assert from "node:assert/strict";
import { describe, it } from "node:test";
import { unpackZipMemory } from "../actions/lib/zip-core.ts";
import { appSlug } from "../player/store.ts";
import { buildZip } from "./zip-builder.ts";

const MINIMAL_ENTRIES = [
  { name: "src/app.yaml", data: "title: Test\nintro: Intro.\nlanguages: [de]\nchapters: [kapitel]\n" },
  { name: "src/kapitel/chapter.yaml", data: "title: Kapitel\npages: [seite]\n" },
  { name: "src/kapitel/seite.yaml", data: "title: Seite\ndescription: Desc\nblocks: []\n" },
];

describe("unpackZipMemory (browser-safe ZIP + SVG checks)", () => {
  it("unpacks a valid deflate-compressed ZIP with src/ at root", async () => {
    const zip = buildZip(MINIMAL_ENTRIES.map((e) => ({ ...e, compress: true })));
    const result = await unpackZipMemory(zip);
    assert.deepEqual(result.problems, []);
    assert.equal(result.files.size, 3);
    assert.match(new TextDecoder().decode(result.files.get("src/app.yaml")), /title: Test/);
  });

  it("strips a single wrapper folder and ignores files outside src/ and src/main.ts", async () => {
    const zip = buildZip([
      { name: "my-app-main/README.md", data: "ignored" },
      { name: "my-app-main/src/main.ts", data: "ignored" },
      ...MINIMAL_ENTRIES.map((e) => ({ name: `my-app-main/${e.name}`, data: e.data })),
    ]);
    const result = await unpackZipMemory(zip);
    assert.deepEqual(result.problems, []);
    assert.equal(result.files.has("src/app.yaml"), true);
    assert.equal(result.files.has("src/main.ts"), false);
    assert.equal(result.files.has("README.md"), false);
  });

  it("refuses SVG images containing scripts or external links", async () => {
    const zip = buildZip([
      ...MINIMAL_ENTRIES,
      { name: "src/images/bad.svg", data: '<svg xmlns="http://www.w3.org/2000/svg"><script>alert(1)</script></svg>' },
    ]);
    const result = await unpackZipMemory(zip);
    assert.ok(result.problems.some((p) => p.code === "svg-script"));
    assert.equal(result.files.size, 0);
  });

  it("accepts clean SVG drawings in src/images/", async () => {
    const svg = '<svg xmlns="http://www.w3.org/2000/svg" width="100" height="50" viewBox="0 0 100 50"><rect width="100" height="50"/></svg>';
    const zip = buildZip([...MINIMAL_ENTRIES, { name: "src/images/ok.svg", data: svg, compress: true }]);
    const result = await unpackZipMemory(zip);
    assert.deepEqual(result.problems, []);
    assert.equal(new TextDecoder().decode(result.files.get("src/images/ok.svg")), svg);
  });

  it("refuses path traversal and corrupted CRC checksums", async () => {
    const badPath = buildZip([...MINIMAL_ENTRIES, { name: "src/../evil.yaml", data: "x" }]);
    const r1 = await unpackZipMemory(badPath);
    assert.ok(r1.problems.some((p) => p.code === "path-dotdot"));

    const corrupt = buildZip([{ ...MINIMAL_ENTRIES[0]!, crc: 0x12345678 }, ...MINIMAL_ENTRIES.slice(1)]);
    const r2 = await unpackZipMemory(corrupt);
    assert.ok(r2.problems.some((p) => p.code === "checksum"));
  });
});

describe("player store helpers", () => {
  it("normalises German titles into safe offline filenames", () => {
    assert.equal(appSlug("Bruchrechnen – Übung 5. Klasse!"), "bruchrechnen-uebung-5-klasse");
    assert.equal(appSlug("Größen & Maße"), "groessen-masse");
    assert.equal(appSlug("   "), "lernapp");
  });
});
