import assert from "node:assert/strict";
import { existsSync } from "node:fs";
import { join } from "node:path";
import {
  pendingContent,
  profile,
  projects,
  skillGroups,
} from "../src/content/portfolio";

function externalUrl(value: string | null, label: string) {
  if (!value) return;
  const url = new URL(value);
  assert(url.protocol === "https:", `${label}: use a real HTTPS URL`);
  assert(
    !/(example\.(com|org)|your[-.]|placeholder)/i.test(url.hostname),
    `${label}: placeholder URL is not allowed`,
  );
}
function localAsset(value: string | null, label: string) {
  if (!value) return;
  assert(
    value.startsWith("/") && !value.startsWith("//") && !value.includes(".."),
    `${label}: use a local public asset path`,
  );
  assert(
    existsSync(join(process.cwd(), "public", value)),
    `${label}: missing file ${value}`,
  );
}

externalUrl(profile.linkedin, "LinkedIn");
externalUrl(profile.github, "GitHub");
if (profile.email)
  assert(
    /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(profile.email),
    "Invalid email address",
  );
localAsset(profile.cv, "CV");
localAsset(profile.portrait, "Portrait");
const slugs = new Set<string>();
for (const project of projects) {
  assert(
    /^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(project.slug),
    "Invalid project slug",
  );
  assert(!slugs.has(project.slug), "Duplicate project slug");
  slugs.add(project.slug);
  externalUrl(project.github, `${project.title} repository`);
  externalUrl(project.demoUrl, `${project.title} demo`);
  localAsset(project.video, `${project.title} video`);
  localAsset(project.videoPoster, `${project.title} poster`);
  if (project.video)
    assert(
      existsSync(
        join(process.cwd(), "public", "videos", `${project.slug}.vtt`),
      ),
      "Add the video's English caption track",
    );
  assert(
    project.implemented.every((item) => !project.planned.includes(item)),
    "Implemented and planned scope overlap",
  );
}
assert(
  skillGroups.every((group) => Array.isArray(group.tools)),
  "Invalid skill group",
);
console.log(
  `Content valid: ${projects.length} real project(s), no fake URLs or missing configured assets.`,
);
console.log("Editorial items still awaiting real content:");
pendingContent.forEach((item) => console.log(`  • ${item}`));
