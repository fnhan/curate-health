/**
 * Curate Lifestyle is on its third cohort. Frank, 2026-12-15.
 *
 *   node scripts/apply-curate-lifestyle-cohort.js
 *   node scripts/apply-curate-lifestyle-cohort.js --apply
 *
 * Without .env.local, run it on the Sanity CLI's own login instead, which is
 * how it was applied, transaction 4CSw36gKrwCvt85jIllltX, after
 * sanity-backup-2026-12-15-before-curate-lifestyle-cohort-documents.tar.gz:
 *
 *   npx sanity exec scripts/lib/exec-cjs.mjs --with-user-token -- scripts/apply-curate-lifestyle-cohort.js
 *   npx sanity exec scripts/lib/exec-cjs.mjs --with-user-token -- scripts/apply-curate-lifestyle-cohort.js --apply
 *
 * His requests, in the project thread that day:
 *
 * - /our-programs/curate-lifestyle-program: "change the 2 1-on-1 check-ins
 *   with the MD and ND/DC, and InBody to 3 instead of just 2", and "update the
 *   Group session info to 40 minute lecture and 20 min interactive discussion
 *   and Q&A".
 * - /our-programs/curate-lifestyle: the CTA still read that the next cohort
 *   launches November 2025 with discounted spots. "the program is in it's 3rd
 *   cohort now with no discounted rates", and "take out the date for the next
 *   cohort, this is past". The new text carries no date.
 * - /our-programs: "change the pricing to $800 instead of $700".
 *
 * The check-in heading counts the rows: three rows of two read "Six
 * Additional Check-Ins", so three rows of three read "Nine".
 *
 * Every change states the exact text it expects and the whole run is refused
 * if one no longer matches, or if a draft of any touched document exists,
 * since publishing the draft would put the old text back. Each patch carries
 * ifRevisionID. The new text is checked against the content rules.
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
    client.mutate(mutations, {
      returnDocuments: false,
      visibility: "sync",
    });
} else {
  ({ query, mutate } = require("./lib/sanity-cli"));
}

const LIFESTYLE = "2980278b-4e34-4e6a-9380-0d93b1cabdbe";
const PROGRAM = "e3d64833-60b1-4f54-bbdb-bda7ce9106fb";
const OUR_PROGRAMS = "f30ba541-92a4-4ce6-9e5a-42c75b3ef4f3";

const CTA_WAS =
  "We’re launching our next cohort November 2025, with discounted spots for the first 12 participants. You’ll be contacted by our team for intake once enrollment opens.";
const CTA_NOW =
  "Curate Lifestyle is now on its third cohort. Each group goes through the program together, led by Dr. Eric Leong and the Curate team. If you've been waiting for the right time to take your health in hand, the next cohort is a good place to start. Get in touch and we'll hold a spot for you.";

const CHECKIN_TITLE_WAS = "Six Additional Check-Ins";
const CHECKIN_TITLE_NOW = "Nine Additional Check-Ins";
const CHECKIN_ROWS = [
  "1-on-1 Check-Ins with our Medical Doctor",
  "1-on-1 Check-Ins with Naturopath or Chiropractor",
  "Progress InBody   Composition Scans",
];

const GROUP_WAS =
  "Curate Lifestyle Group Sessions are composed of a 20-minute informational lecture (topics listed below) followed by 40 minutes of Q&A and Interactivity";
const GROUP_NOW =
  "Curate Lifestyle Group Sessions are composed of a 40-minute informational lecture (topics listed below) followed by 20 minutes of interactive discussion and Q&A";

const PRICE_WAS = "Flat $700 program rate*";
const PRICE_NOW = "Flat $800 program rate*";

function rules(label, text, problems) {
  if (/[–—]/.test(text)) problems.push(`${label}: em or en dash`);
  if (text.includes("!")) problems.push(`${label}: exclamation mark`);
  for (const h of findAmerican(text)) problems.push(`${label}: ${h.rule}`);
  for (const h of findBanned(text)) problems.push(`${label}: ${h.rule}`);
}

(async () => {
  const problems = [];
  const ids = [LIFESTYLE, PROGRAM, OUR_PROGRAMS];

  const docs = await query(
    `{
      "life": *[_id == $life][0]{_id, _rev, call_to_action},
      "prog": *[_id == $prog][0]{_id, _rev, additionalCheckinTitle, additionalCheckin, groupSectionDescription},
      "ours": *[_id == $ours][0]{_id, _rev, "price": threePaths.tableContent.pricing.curateLifestyle},
      "drafts": *[_id in $drafts]._id
    }`,
    {
      life: LIFESTYLE,
      prog: PROGRAM,
      ours: OUR_PROGRAMS,
      drafts: ids.map((id) => `drafts.${id}`),
    }
  );

  if (!docs.life) problems.push(`no serviceLifestyle ${LIFESTYLE}`);
  if (!docs.prog) problems.push(`no serviceLifestyleProgram ${PROGRAM}`);
  if (!docs.ours) problems.push(`no ourPrograms ${OUR_PROGRAMS}`);
  if (docs.drafts?.length) {
    problems.push(
      `drafts exist and would revert this on Publish: ${docs.drafts.join(", ")}`
    );
  }

  for (const [label, text] of [
    ["call_to_action", CTA_NOW],
    ["additionalCheckinTitle", CHECKIN_TITLE_NOW],
    ["groupSectionDescription", GROUP_NOW],
    ["pricing", PRICE_NOW],
  ]) {
    rules(label, text, problems);
  }

  const mutations = [];
  const report = [];
  const show = (where, was, now) => {
    report.push(`  ${where}`);
    report.push(`    was  ${JSON.stringify(was)}`);
    report.push(`    now  ${JSON.stringify(now)}`);
  };

  // a. The Curate Lifestyle call to action: no date, no discount.
  if (docs.life) {
    if (docs.life.call_to_action === CTA_NOW) {
      report.push("  Curate Lifestyle, call_to_action: already done.");
    } else if (docs.life.call_to_action !== CTA_WAS) {
      problems.push(
        `call_to_action reads ${JSON.stringify(docs.life.call_to_action)}`
      );
    } else {
      show("Curate Lifestyle, call_to_action", CTA_WAS, CTA_NOW);
      mutations.push({
        patch: {
          id: LIFESTYLE,
          ifRevisionID: docs.life._rev,
          set: { call_to_action: CTA_NOW },
        },
      });
    }
  }

  // b and c. The program page: check-ins 2 to 3, group session format.
  if (docs.prog) {
    const set = {};
    const rows = docs.prog.additionalCheckin ?? [];
    const descs = rows.map((r) => r.checkinDescription);
    if (JSON.stringify(descs) !== JSON.stringify(CHECKIN_ROWS)) {
      problems.push(`additionalCheckin rows read ${JSON.stringify(descs)}`);
    } else {
      rows.forEach((row) => {
        if (row.checkinCount === 3) return;
        if (row.checkinCount !== 2) {
          problems.push(
            `${row.checkinDescription}: checkinCount is ${row.checkinCount}, expected 2`
          );
          return;
        }
        show(`Program, check-in "${row.checkinDescription}", checkinCount`, 2, 3);
        set[`additionalCheckin[_key=="${row._key}"].checkinCount`] = 3;
      });
    }

    const title = docs.prog.additionalCheckinTitle;
    if (title !== CHECKIN_TITLE_NOW) {
      if (title !== CHECKIN_TITLE_WAS) {
        problems.push(`additionalCheckinTitle reads ${JSON.stringify(title)}`);
      } else {
        show("Program, additionalCheckinTitle", title, CHECKIN_TITLE_NOW);
        set.additionalCheckinTitle = CHECKIN_TITLE_NOW;
      }
    }

    const group = docs.prog.groupSectionDescription;
    if (group !== GROUP_NOW) {
      if (group !== GROUP_WAS) {
        problems.push(`groupSectionDescription reads ${JSON.stringify(group)}`);
      } else {
        show("Program, groupSectionDescription", group, GROUP_NOW);
        set.groupSectionDescription = GROUP_NOW;
      }
    }

    if (Object.keys(set).length) {
      mutations.push({
        patch: { id: PROGRAM, ifRevisionID: docs.prog._rev, set },
      });
    } else {
      report.push("  Program page: already done.");
    }
  }

  // d. The Curate Lifestyle price on /our-programs.
  if (docs.ours) {
    const price = docs.ours.price ?? [];
    if (price[0] === PRICE_NOW) {
      report.push("  Our Programs, Curate Lifestyle pricing: already done.");
    } else if (price[0] !== PRICE_WAS) {
      problems.push(`Curate Lifestyle pricing reads ${JSON.stringify(price)}`);
    } else {
      show("Our Programs, threePaths pricing, Curate Lifestyle", PRICE_WAS, PRICE_NOW);
      mutations.push({
        patch: {
          id: OUR_PROGRAMS,
          ifRevisionID: docs.ours._rev,
          set: { "threePaths.tableContent.pricing.curateLifestyle[0]": PRICE_NOW },
        },
      });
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
