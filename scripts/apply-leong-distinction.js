/**
 * Dr. Leong's canonical line on his own page, item 16. Frank, 2026-12-03.
 *
 *   node scripts/apply-leong-distinction.js
 *   node scripts/apply-leong-distinction.js --apply
 *
 * The line is one of the canonical strings in CLAUDE.md, used word for word,
 * and until now it appeared on the Curate Lifestyle page and not on his. It
 * goes in `distinction`, a field that is new and shown under the credentials,
 * so his bio, which is out of scope, is untouched.
 *
 * THE FIELD IS INVISIBLE UNTIL THE CODE DEPLOYS. Until then the Studio shows
 * "Unknown field" on his record. **Do not press Remove field**: it deletes the
 * line. It clears on the deploy.
 *
 * It states the value it expects and refuses if that no longer matches, so a
 * Studio edit since cannot be overwritten.
 */
const { mutate, query } = require("./lib/sanity-cli");
const { findBanned, findAmerican } = require("./lib/content-rules");

const APPLY = process.argv.includes("--apply");

const ID = "practitioner-dr-eric-leong";
const LINE =
  "Canada's only Lifestyle Medicine clinic with a triple-certified Gastroenterologist, Internal Medicine and Lifestyle Medicine Doctor.";

(async () => {
  const problems = [];

  if (/[—–]/.test(LINE)) problems.push("the line carries a dash");
  if (/!/.test(LINE)) problems.push("the line carries an exclamation mark");
  if (/\p{Cf}/u.test(LINE)) problems.push("the line carries invisible characters");
  const banned = findBanned(LINE);
  if (banned.length) problems.push(`the line uses ${JSON.stringify(banned)}`);
  const american = findAmerican(LINE);
  if (american.length) problems.push(`the line spells ${JSON.stringify(american)}`);

  const doc = await query(`*[_id == $id][0]{_id, _rev, name, distinction}`, {
    id: ID,
  });
  if (!doc) problems.push(`no document ${ID}`);

  const draft = await query(`*[_id == $id][0]._id`, { id: `drafts.${ID}` });
  if (draft) problems.push(`a draft exists and would revert this on Publish: ${draft}`);

  if (doc && doc.distinction === LINE) {
    console.log("\n  Already reads the canonical line. Nothing to do.");
    return;
  }
  if (doc && doc.distinction != null) {
    problems.push(`distinction reads ${JSON.stringify(doc.distinction)}, expected nothing`);
  }

  if (problems.length) {
    console.error("\n  REFUSED, nothing written:");
    problems.forEach((p) => console.error(`    ${p}`));
    process.exitCode = 1;
    return;
  }

  console.log(`\n  ${doc.name}, distinction`);
  console.log("    was  null");
  console.log(`    now  ${JSON.stringify(LINE)}\n`);

  if (!APPLY) {
    console.log("  Dry run. Re-run with --apply.");
    return;
  }

  const result = await mutate([
    { patch: { id: ID, ifRevisionID: doc._rev, set: { distinction: LINE } } },
  ]);
  console.log(`  Applied. Transaction ${result.transactionId}.`);
})().catch((e) => {
  console.error("FAILED:", e.message);
  process.exitCode = 1;
});
