/**
 * The Curate Lifestyle referral form, V7 to V8. Frank, 2026-12-29: "update
 * this form on the website, for all links and pages that use this referral
 * form".
 *
 *   npx sanity exec scripts/lib/exec-cjs.mjs --with-user-token -- scripts/swap-referral-form.js --file=PATH
 *   npx sanity exec scripts/lib/exec-cjs.mjs --with-user-token -- scripts/swap-referral-form.js --file=PATH --apply
 *
 * Three documents each hold their own reference to the PDF: Curate Lifestyle,
 * the Curate Lifestyle Program and Our Programs. Dr. Leong's button reads the
 * first. All three move in one transaction, so no page is left on the old form.
 *
 * Refuses if the file is not the one Frank sent, if anything other than those
 * three fields references the old form, or if a draft of one of them exists,
 * since publishing it would put the old form back. The old PDF stays in the
 * library, unreferenced. Applied in transaction iC7XMlXWJMi57ja4sNkfbN.
 */
const crypto = require("node:crypto");
const fs = require("node:fs");
const { getCliClient } = require("sanity/cli");

const APPLY = process.argv.includes("--apply");
const FILE = process.argv.find((a) => a.startsWith("--file="))?.slice(7);

const SHA256 = "4d55b1c7f787e08d853421ee0c92ec3df05d8fad99a7d039a9ae461410825271";
// The name a physician's download is saved under, see lib/asset-download.ts.
const FILENAME = "Curate Lifestyle Referral Form V8 - Interactive.pdf";
const OLD = "file-6cb3d58ca11474dacffaa870ecaa71c6e2476ca6-pdf";
const FIELDS = {
  "2980278b-4e34-4e6a-9380-0d93b1cabdbe": "referral_form_pdf",
  "e3d64833-60b1-4f54-bbdb-bda7ce9106fb": "referral_form_pdf",
  "f30ba541-92a4-4ce6-9e5a-42c75b3ef4f3": "curateLifestyle.referral_form_pdf",
};

const client = getCliClient({
  projectId: "rwc5kyvy",
  dataset: "production",
  apiVersion: "2024-01-18",
});
const raw = { perspective: "raw" };
const at = (doc, path) => path.split(".").reduce((o, k) => o?.[k], doc);

(async () => {
  if (!FILE) throw new Error("--file=PATH is required");
  const body = fs.readFileSync(FILE);
  const sha = crypto.createHash("sha256").update(body).digest("hex");
  if (sha !== SHA256) throw new Error(`not the V8 form, sha256 ${sha}`);

  const ids = Object.keys(FIELDS);
  const drafts = await client.fetch(
    "*[_id in $d]._id",
    { d: ids.map((id) => `drafts.${id}`) },
    raw
  );
  if (drafts.length) throw new Error(`drafts exist: ${drafts.join(", ")}`);

  const docs = await client.fetch("*[references($old)]", { old: OLD }, raw);
  if (!docs.length) {
    console.log("Nothing references the old form. Already done.");
    return;
  }
  const strays = docs.filter((d) => !FIELDS[d._id]);
  if (strays.length || docs.length !== ids.length) {
    throw new Error(`unexpected references: ${docs.map((d) => d._id).join(", ")}`);
  }
  for (const doc of docs) {
    const path = FIELDS[doc._id];
    const uses = JSON.stringify(doc).split(OLD).length - 1;
    if (at(doc, path)?.asset?._ref !== OLD || uses !== 1) {
      throw new Error(`${doc._type}: expected the old form once, at ${path}`);
    }
    console.log(`  ${doc._type}  ${path}  V7 -> V8`);
  }
  if (!APPLY) {
    console.log("Dry run, nothing written. Re-run with --apply.");
    return;
  }

  const asset = await client.assets.upload("file", body, {
    filename: FILENAME,
    contentType: "application/pdf",
  });
  console.log(`Uploaded ${asset._id} as ${asset.originalFilename}`);

  const result = await client.mutate(
    docs.map((doc) => ({
      patch: {
        id: doc._id,
        ifRevisionID: doc._rev,
        set: {
          [`${FIELDS[doc._id]}.asset`]: { _type: "reference", _ref: asset._id },
        },
      },
    })),
    { returnDocuments: false, visibility: "sync" }
  );
  console.log(`Applied. Transaction ${result.transactionId}`);
})().catch((e) => {
  console.error("FAILED, not completed:", e.message);
  process.exitCode = 1;
});
