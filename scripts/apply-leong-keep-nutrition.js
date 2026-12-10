/**
 * Dr. Leong stays on Nutritional Counselling, and his own page offers the
 * Curate Lifestyle program instead. Frank, 2026-12-10.
 *
 *   node scripts/apply-leong-keep-nutrition.js
 *   node scripts/apply-leong-keep-nutrition.js --apply
 *
 * "You can keep Dr. Leong's profile on nutritional counseling page. However,
 * under his profile in offerings, make sure to have it [Curate] Lifestyle
 * program instead of nutritional counseling."
 *
 * His first instruction, "Change Dr. Leong's offering to Curate Lifestyle
 * Program page, instead of Nutritional Counselling", was read as taking him
 * off the treatment, and apply-leong-program-and-classes-note.js did that.
 * He meant his own page. So, in one transaction:
 *
 * 1. He goes back on Nutritional Counselling's practitioners, in the place
 *    and with the key he had, read off
 *    sanity-backup-2026-12-10-before-leong-program-and-classes-note-documents:
 *    Dr. Gabriele, Dr. Leong, Dr. Nhan.
 *
 * 2. His record leaves that treatment off his page, in `hiddenServices`,
 *    "Left Off Their Page" in the Studio. The program card comes from the
 *    program document, which already lists him.
 *
 * UNTIL THE CODE DEPLOYS the Studio shows "Unknown field" on his record. **Do
 * not press Remove field**: it deletes the setting. And the live page, on the
 * code before it, lists Nutritional Counselling again for those minutes.
 *
 * Every change states the value it expects and refuses the whole run if one
 * no longer matches, and each patch carries ifRevisionID.
 */
const { mutate, query } = require("./lib/sanity-cli");

const APPLY = process.argv.includes("--apply");

const LEONG = "practitioner-dr-eric-leong";
const GABRIELE = "practitioner-dr-david-gabriele";
const NHAN = "practitioner-dr-frank-nhan";
const NUTRITION = "889be411-6ad0-483b-83d6-90123d3da61e";

// Exactly the item the treatment held before 2026-12-10, key included.
const LEONG_ITEM = { _key: LEONG, _ref: LEONG, _type: "reference" };
const HIDDEN = [
  { _key: "nutritional-counselling", _ref: NUTRITION, _type: "reference" },
];

(async () => {
  const problems = [];

  const docs = await query(
    `{
      "leong": *[_id == $leong][0]{_id, _rev, name, hiddenServices},
      "nutrition": *[_id == $nutrition][0]{_id, _rev, title, practitioners},
      "drafts": *[_id in [$dl, $dn]]._id
    }`,
    {
      leong: LEONG,
      nutrition: NUTRITION,
      dl: `drafts.${LEONG}`,
      dn: `drafts.${NUTRITION}`,
    }
  );

  if (!docs.leong) problems.push(`no practitioner ${LEONG}`);
  if (!docs.nutrition) problems.push(`no treatment ${NUTRITION}`);
  if (docs.drafts?.length) {
    problems.push(
      `drafts exist and would revert this on Publish: ${docs.drafts.join(", ")}`
    );
  }

  const mutations = [];
  const report = [];

  // 1. Back on the treatment, after Dr. Gabriele.
  if (docs.nutrition) {
    const refs = (docs.nutrition.practitioners ?? []).map((p) => p._ref);
    if (refs.includes(LEONG)) {
      report.push("  Nutritional Counselling: already lists Dr. Leong.");
    } else if (JSON.stringify(refs) !== JSON.stringify([GABRIELE, NHAN])) {
      problems.push(
        `Nutritional Counselling lists ${JSON.stringify(refs)}, expected Dr. Gabriele then Dr. Nhan`
      );
    } else {
      report.push("  Nutritional Counselling, Practitioners");
      report.push("    was  Dr. David Gabriele, Dr. Frank Nhan");
      report.push("    now  Dr. David Gabriele, Dr. Eric Leong, Dr. Frank Nhan");
      mutations.push({
        patch: {
          id: NUTRITION,
          ifRevisionID: docs.nutrition._rev,
          insert: {
            after: `practitioners[_key=="${GABRIELE}"]`,
            items: [LEONG_ITEM],
          },
        },
      });
    }
  }

  // 2. Off his own page.
  if (docs.leong) {
    const hidden = (docs.leong.hiddenServices ?? []).map((h) => h._ref);
    if (hidden.length === 1 && hidden[0] === NUTRITION) {
      report.push("  Dr. Leong: already leaves Nutritional Counselling off his page.");
    } else if (hidden.length) {
      problems.push(`hiddenServices reads ${JSON.stringify(hidden)}, expected nothing`);
    } else {
      report.push("  Dr. Eric Leong, Left Off Their Page");
      report.push("    was  (empty)");
      report.push("    now  Nutritional Counselling");
      mutations.push({
        patch: {
          id: LEONG,
          ifRevisionID: docs.leong._rev,
          set: { hiddenServices: HIDDEN },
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
