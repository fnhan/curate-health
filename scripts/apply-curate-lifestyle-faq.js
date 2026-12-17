/**
 * Curate Lifestyle: the doctors' sessions, the fax number and a cost FAQ.
 * Frank, 2026-12-15, the second round after apply-curate-lifestyle-cohort.js.
 *
 *   node scripts/apply-curate-lifestyle-faq.js
 *   node scripts/apply-curate-lifestyle-faq.js --apply
 *
 * Without .env.local, on the Sanity CLI's own login:
 *
 *   npx sanity exec scripts/lib/exec-cjs.mjs --with-user-token -- scripts/apply-curate-lifestyle-faq.js
 *   npx sanity exec scripts/lib/exec-cjs.mjs --with-user-token -- scripts/apply-curate-lifestyle-faq.js --apply
 *
 * 1. /our-programs, the Curate Lifestyle format list: "4 Check-in sessions"
 *    becomes "5 1-on-1 sessions with the doctors". Frank: "should be 5
 *    One-In-One sessions with the doctors instead of check ins", then
 *    "1-on-1 sessions".
 * 2. The "How do I start?" FAQ: the fax number had an extra 1,
 *    416-900-33111. Frank: "take out the extra 1 please".
 * 3. A new FAQ, "How much does the program cost?", right after "Is this
 *    covered by insurance?". Frank asked for one saying the program is
 *    partially covered, and that the part not covered is $800, for the visits
 *    with the naturopathic doctor and the other professionals. The OHIP line
 *    uses the canonical framing from CLAUDE.md.
 *
 * "Initial 2 visits (ND/DC + MD)" is left as it is.
 *
 * Every change states the text it expects, the whole run is refused if one no
 * longer matches or a draft exists, and each patch carries ifRevisionID.
 */
const { findAmerican, findBanned } = require("./lib/content-rules");

const APPLY = process.argv.includes("--apply");
const CLI = process.argv.includes("--cli");

let query;
let mutate;
if (CLI) {
  const { getCliClient } = require("sanity/cli");
  const client = getCliClient({
    projectId: "rwc5kyvy",
    dataset: "production",
    apiVersion: "2024-01-18",
  });
  query = (groq, params) => client.fetch(groq, params, { perspective: "raw" });
  mutate = (mutations) =>
    client.mutate(mutations, { returnDocuments: false, visibility: "sync" });
} else {
  ({ query, mutate } = require("./lib/sanity-cli"));
}

const LIFESTYLE = "2980278b-4e34-4e6a-9380-0d93b1cabdbe";
const OUR_PROGRAMS = "f30ba541-92a4-4ce6-9e5a-42c75b3ef4f3";

const FORMAT_WAS =
  "Initial evaluation with our MD/ND Team\n4 Check-in sessions\n8 Group-Sessions (once/week)";
const FORMAT_NOW =
  "Initial evaluation with our MD/ND Team\n5 1-on-1 sessions with the doctors\n8 Group-Sessions (once/week)";

const START_KEY = "964f07c9e237";
const FAX_BLOCK_KEY = "145233498cdb";
const FAX_WAS = "Step 2: Fax it to us at 416-900-33111";
const FAX_NOW = "Step 2: Fax it to us at 416-900-3311";

const INSURANCE_KEY = "d763809db09e";
const INSURANCE_TITLE = "Is this covered by insurance?";
const COST_TITLE = "How much does the program cost?";
const COST_TEXT =
  "Curate Lifestyle is partially covered by OHIP and most benefit programs. A physician referral is needed for the OHIP portion. The part OHIP doesn't cover is $800, which pays for your visits with our naturopathic doctor and the other professionals on the program team. Extended health plans often reimburse some of that, so it's worth checking your coverage.";
const COST_ITEM = {
  _key: "c0571f2a8e41",
  _type: "question",
  title: COST_TITLE,
  description: [
    {
      _key: "c0571f2a8e42",
      _type: "block",
      style: "normal",
      markDefs: [],
      children: [
        { _key: "c0571f2a8e43", _type: "span", marks: [], text: COST_TEXT },
      ],
    },
  ],
};

function rules(label, text, problems) {
  if (/[–—]/.test(text)) problems.push(`${label}: em or en dash`);
  if (text.includes("!")) problems.push(`${label}: exclamation mark`);
  for (const h of findAmerican(text)) problems.push(`${label}: ${h.rule}`);
  for (const h of findBanned(text)) problems.push(`${label}: ${h.rule}`);
}

(async () => {
  const problems = [];

  const docs = await query(
    `{
      "life": *[_id == $life][0]{_id, _rev, faq},
      "ours": *[_id == $ours][0]{_id, _rev, "format": curateLifestyle.structure.format},
      "drafts": *[_id in $drafts]._id
    }`,
    {
      life: LIFESTYLE,
      ours: OUR_PROGRAMS,
      drafts: [`drafts.${LIFESTYLE}`, `drafts.${OUR_PROGRAMS}`],
    }
  );

  if (!docs.life) problems.push(`no serviceLifestyle ${LIFESTYLE}`);
  if (!docs.ours) problems.push(`no ourPrograms ${OUR_PROGRAMS}`);
  if (docs.drafts?.length) {
    problems.push(
      `drafts exist and would revert this on Publish: ${docs.drafts.join(", ")}`
    );
  }

  rules("format", FORMAT_NOW, problems);
  rules("fax", FAX_NOW, problems);
  rules("cost title", COST_TITLE, problems);
  rules("cost answer", COST_TEXT, problems);
  if (!COST_TEXT.includes("partially covered by OHIP and most benefit programs")) {
    problems.push("cost answer: OHIP framing is not the canonical string");
  }

  const mutations = [];
  const report = [];
  const show = (where, was, now) => {
    report.push(`  ${where}`);
    report.push(`    was  ${JSON.stringify(was)}`);
    report.push(`    now  ${JSON.stringify(now)}`);
  };

  // 1. /our-programs format list.
  if (docs.ours) {
    if (docs.ours.format === FORMAT_NOW) {
      report.push("  Our Programs, Curate Lifestyle format: already done.");
    } else if (docs.ours.format !== FORMAT_WAS) {
      problems.push(`Curate Lifestyle format reads ${JSON.stringify(docs.ours.format)}`);
    } else {
      show("Our Programs, curateLifestyle.structure.format", FORMAT_WAS, FORMAT_NOW);
      mutations.push({
        patch: {
          id: OUR_PROGRAMS,
          ifRevisionID: docs.ours._rev,
          set: { "curateLifestyle.structure.format": FORMAT_NOW },
        },
      });
    }
  }

  // 2 and 3. The Curate Lifestyle FAQ.
  if (docs.life) {
    const faq = docs.life.faq ?? [];
    const set = {};
    const insert = [];

    const start = faq.find((q) => q._key === START_KEY);
    const block = start?.description?.find((b) => b._key === FAX_BLOCK_KEY);
    const span = block?.children?.length === 1 ? block.children[0] : null;
    if (!span) {
      problems.push("How do I start?: fax line not found where expected");
    } else if (span.text !== FAX_NOW) {
      if (span.text !== FAX_WAS) {
        problems.push(`fax line reads ${JSON.stringify(span.text)}`);
      } else {
        show('Curate Lifestyle FAQ "How do I start?", step 2', FAX_WAS, FAX_NOW);
        set[
          `faq[_key=="${START_KEY}"].description[_key=="${FAX_BLOCK_KEY}"].children[_key=="${span._key}"].text`
        ] = FAX_NOW;
      }
    }

    const titles = faq.map((q) => q.title);
    const at = faq.findIndex((q) => q._key === INSURANCE_KEY);
    if (titles.includes(COST_TITLE)) {
      report.push("  Curate Lifestyle FAQ: the cost question is already there.");
    } else if (at < 0 || faq[at].title !== INSURANCE_TITLE) {
      problems.push(`no "${INSURANCE_TITLE}" question to place the new one after`);
    } else {
      report.push(`  Curate Lifestyle FAQ, new question after "${INSURANCE_TITLE}"`);
      report.push(`    title   ${JSON.stringify(COST_TITLE)}`);
      report.push(`    answer  ${JSON.stringify(COST_TEXT)}`);
      insert.push({
        insert: { after: `faq[_key=="${INSURANCE_KEY}"]`, items: [COST_ITEM] },
      });
    }

    if (Object.keys(set).length || insert.length) {
      const patch = { id: LIFESTYLE, ifRevisionID: docs.life._rev };
      if (Object.keys(set).length) patch.set = set;
      if (insert.length) patch.insert = insert[0].insert;
      mutations.push({ patch });
    }
  }

  if (problems.length) {
    console.error("\n  REFUSED, nothing written:");
    problems.forEach((p) => console.error(`    ${p}`));
    process.exitCode = 1;
    return;
  }

  console.log("");
  report.forEach((line) => console.log(line));
  console.log("");

  if (!mutations.length) {
    console.log("  Nothing to do.");
    return;
  }

  if (!APPLY) {
    console.log("  Dry run. Re-run with --apply.");
    return;
  }

  const result = await mutate(mutations);
  console.log(`  Applied. Transaction ${result.transactionId}.`);
})().catch((e) => {
  console.error("FAILED:", e.message);
  process.exitCode = 1;
});
