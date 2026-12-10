/**
 * Three data changes from Frank, 2026-12-10, in one transaction.
 *
 *   node scripts/apply-leong-program-and-classes-note.js
 *   node scripts/apply-leong-program-and-classes-note.js --apply
 *
 * 1. Dr. Leong runs the Curate Lifestyle program. "Change Dr. Leong's
 *    offering to Curate Lifestyle Program page, instead of Nutritional
 *    Counselling." He goes on the program document's Practitioners list,
 *    "Shared | Programs" in the Studio, which exists for exactly this: "Who
 *    delivers this program." Nothing on the live site reads that document
 *    until the code that lists programs on a practitioner's page deploys, so
 *    this half shows nowhere until then. The field is already in the schema,
 *    so there is no "Unknown field" in the Studio.
 *
 * 2. And he comes off Nutritional Counselling, which shows straight away:
 *    that page stops listing him, and his own page drops it within the hour.
 *    Dr. Gabriele and Dr. Nhan stay on it.
 *
 * 3. The second line of the /classes note, in Frank's words: "Comfortable
 *    activewear is recommended, and layers for the weather." It replaces
 *    "Wear workout clothes and bring layers for the weather." Live with the
 *    write. scripts/apply-class-schedule.js carries the same line, so a
 *    re-run of that script does not put the old one back.
 *
 * Every change states the value it expects and refuses the whole run if one
 * no longer matches, and each patch carries ifRevisionID, so a Studio edit in
 * the meantime fails the transaction rather than being overwritten.
 */
const { mutate, query } = require("./lib/sanity-cli");
const { findBanned, findAmerican } = require("./lib/content-rules");

const APPLY = process.argv.includes("--apply");

const LEONG = "practitioner-dr-eric-leong";
const PROGRAM = "program-curate-lifestyle";
const NUTRITION = "889be411-6ad0-483b-83d6-90123d3da61e";
const SCHEDULE = "classSchedule";

const NEWLINE = String.fromCharCode(10);
const MATS = "Mats are provided, and you are welcome to bring your own.";
const OLD_NOTE = [
  MATS,
  "Wear workout clothes and bring layers for the weather.",
].join(NEWLINE);
const NEW_NOTE = [
  MATS,
  "Comfortable activewear is recommended, and layers for the weather.",
].join(NEWLINE);

function copyProblems(text) {
  const problems = [];
  if (/[—–]/.test(text)) problems.push("carries a dash");
  if (/!/.test(text)) problems.push("carries an exclamation mark");
  if (/\p{Cf}/u.test(text)) problems.push("carries invisible characters");
  const banned = findBanned(text);
  if (banned.length) problems.push(`uses ${JSON.stringify(banned)}`);
  const american = findAmerican(text);
  if (american.length) problems.push(`spells ${JSON.stringify(american)}`);
  return problems;
}

(async () => {
  const problems = copyProblems(NEW_NOTE).map((p) => `the note ${p}`);

  const docs = await query(
    `{
      "leong": *[_id == $leong][0]{_id, name, isActive},
      "program": *[_id == $program][0]{_id, _rev, title, "slug": slug.current, isActive, "refs": practitioners[]._ref},
      "nutrition": *[_id == $nutrition][0]{_id, _rev, title, "refs": practitioners[]._ref, "names": practitioners[]->name},
      "schedule": *[_id == $schedule][0]{_id, _rev, note},
      "drafts": *[_id in [$dp, $dn, $ds]]._id
    }`,
    {
      leong: LEONG,
      program: PROGRAM,
      nutrition: NUTRITION,
      schedule: SCHEDULE,
      dp: `drafts.${PROGRAM}`,
      dn: `drafts.${NUTRITION}`,
      ds: `drafts.${SCHEDULE}`,
    }
  );

  if (!docs.leong) problems.push(`no practitioner ${LEONG}`);
  if (!docs.program) problems.push(`no program ${PROGRAM}`);
  if (!docs.nutrition) problems.push(`no treatment ${NUTRITION}`);
  if (!docs.schedule) problems.push(`no document ${SCHEDULE}`);
  if (docs.drafts?.length) {
    problems.push(
      `drafts exist and would revert this on Publish: ${docs.drafts.join(", ")}`
    );
  }

  const mutations = [];
  const report = [];

  // 1. The program lists him.
  if (docs.program) {
    if (docs.program.slug !== "curate-lifestyle") {
      problems.push(`program slug reads ${JSON.stringify(docs.program.slug)}`);
    }
    const refs = docs.program.refs ?? [];
    if (refs.includes(LEONG)) {
      report.push("  Curate Lifestyle program: already lists Dr. Leong.");
    } else if (refs.length) {
      problems.push(
        `program practitioners read ${JSON.stringify(refs)}, expected none`
      );
    } else {
      report.push("  Curate Lifestyle program, Practitioners");
      report.push("    was  (empty)");
      report.push("    now  Dr. Eric Leong");
      mutations.push({
        patch: {
          id: PROGRAM,
          ifRevisionID: docs.program._rev,
          set: {
            practitioners: [
              { _key: "eric-leong", _type: "reference", _ref: LEONG },
            ],
          },
        },
      });
    }
  }

  // 2. Nutritional Counselling does not.
  if (docs.nutrition) {
    const refs = docs.nutrition.refs ?? [];
    if (!refs.includes(LEONG)) {
      report.push("  Nutritional Counselling: already without Dr. Leong.");
    } else if (refs.length !== 3) {
      problems.push(
        `Nutritional Counselling lists ${JSON.stringify(docs.nutrition.names)}, expected three`
      );
    } else {
      report.push("  Nutritional Counselling, Practitioners");
      report.push(`    was  ${docs.nutrition.names.join(", ")}`);
      report.push(
        `    now  ${docs.nutrition.names.filter((n) => n !== "Dr. Eric Leong").join(", ")}`
      );
      mutations.push({
        patch: {
          id: NUTRITION,
          ifRevisionID: docs.nutrition._rev,
          unset: [`practitioners[_ref=="${LEONG}"]`],
        },
      });
    }
  }

  // 3. The /classes note.
  if (docs.schedule) {
    if (docs.schedule.note === NEW_NOTE) {
      report.push("  /classes note: already Frank's wording.");
    } else if (docs.schedule.note !== OLD_NOTE) {
      problems.push(
        `the /classes note reads ${JSON.stringify(docs.schedule.note)}, not the expected text`
      );
    } else {
      report.push("  /classes note, second line");
      report.push("    was  Wear workout clothes and bring layers for the weather.");
      report.push(
        "    now  Comfortable activewear is recommended, and layers for the weather."
      );
      mutations.push({
        patch: {
          id: SCHEDULE,
          ifRevisionID: docs.schedule._rev,
          set: { note: NEW_NOTE },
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
