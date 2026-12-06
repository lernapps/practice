// Removes what a skill marks with `[coding-agent]` (it applies only to a coding agent with a shell and a project folder, not in a browser chat).
// The mark opens a line, a list item, a paragraph or a heading; a heading covers its section, up to the next heading
// of the same or a higher level. The same reading as test/skills-coding-agent-marker.test.ts of @lernapps/tooling.

/** @param {string} text */
export function stripCodingAgent(text) {
  const out = [];
  let skipLevel = 0; // level of the `[coding-agent]` heading whose section we are in, 0 = none
  let block = [];
  let inFence = false;
  const flush = () => {
    const first = (block[0] ?? "").replace(/^\s*(?:[-*]|\d+\.)\s+(?:\[[ x]\]\s+)?/, "");
    if (skipLevel === 0 && !first.startsWith("[coding-agent]")) out.push(...block);
    block = [];
  };
  for (const line of text.split("\n")) {
    if (line.startsWith("```")) inFence = !inFence;
    const heading = !inFence ? /^(#+)\s+(.*)$/.exec(line) : null;
    if (heading) {
      flush();
      const level = heading[1].length;
      if (skipLevel !== 0 && level <= skipLevel) skipLevel = 0;
      if (heading[2].startsWith("[coding-agent]")) skipLevel = level;
      if (skipLevel === 0) out.push(line);
      continue;
    }
    if (line.trim() === "" && !inFence) {
      flush();
      if (skipLevel === 0) out.push(line);
      continue;
    }
    if (!inFence && /^\s*(?:[-*]|\d+\.)\s/.test(line)) flush();
    block.push(line);
  }
  flush();
  // a removed block leaves a blank line behind: keep at most one
  return out.join("\n").replace(/\n{3,}/g, "\n\n");
}
