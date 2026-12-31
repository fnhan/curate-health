/**
 * Swaps the Curate Lifestyle referral form for a new PDF everywhere it is used.
 *
 *   npx sanity exec scripts/lib/exec-cjs.mjs --with-user-token -- scripts/swap-referral-form.js --file=PATH --sha256=HASH
 *   the same again with --apply
 *
 * Three documents each hold their own reference to the PDF: Curate Lifestyle,
 * the Curate Lifestyle Program and Our Programs. Dr. Leong's button reads the
 * first. All three move in one transaction, so no page is left on the old form.
 *
 * Refuses if the file is not the one --sha256 names, if anything other than
 * those three fields references the live form, or if a draft of one of them
 * exists, since publishing it would put the old form back. The old PDF stays in
 * the library, unreferenced.
 *
 * Applied 2026-12-29 (V7 to V8, iC7XMlXWJMi57ja4sNkfbN,
 * and 2026-12-31 (V8 with the PMOS/PCOS wording, BH43xmNyEzV8o94IH5ztk6).
 */
const crypto = require("node:crypto");
const fs = require("node:fs");
const { getCliClient } = require("sanity/cli");

const APPLY = process.argv.includes("--apply");
const FILE = process.argv.find((a) => a.startsWith("--file="))?.slice(7);

const SHA256 = process.argv.find((a) => a.startsWith("--sha256="))?.slice(9);
// The name a physician's download is saved under, see lib/asset-download.ts.
const FILENAME = "Curate Lifestyle Referral Form V8 - Interactive.pdf";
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
  if (!FILE || !SHA256) throw new Error("--file=PATH and --sha256=HASH are required");
  const body = fs.readFileSync(FILE);
  const sha = crypto.createHash("sha256").update(body).digest("hex");
  if (sha !== SHA256) throw new Error(`not the expected file, sha256 ${sha}`);

  const ids = Object.keys(FIELDS);
  const drafts = await client.fetch(
    "*[_id in $d]._id",
    { d: ids.map((id) => `drafts.${id}`) },
    raw
  );
  if (drafts.length) throw new Error(`drafts exist: ${drafts.join(", ")}`);

  // Sanity names a file after its sha1, so a changed PDF always gets a new URL.
  const NEW = `file-${crypto.createHash("sha1").update(body).digest("hex")}-pdf`;
  const OLD = await client.fetch(
    "*[_id == $id][0].referral_form_pdf.asset._ref",
    { id: ids[0] },
    raw
  );
  if (!OLD) throw new Error("Curate Lifestyle has no form to replace");
  if (OLD === NEW) {
    console.log("Curate Lifestyle already has this file. Already done.");
    return;
  }

  const docs = await client.fetch("*[references($old)]", { old: OLD }, raw);
  const strays = docs.filter((d) => !FIELDS[d._id]);
  if (strays.length || docs.length !== ids.length) {
    throw new Error(`unexpected references: ${docs.map((d) => d._id).join(", ")}`);
  }
  for (const doc of docs) {
    const path = FIELDS[doc._id];
    const uses = JSON.stringify(doc).split(OLD).length - 1;
    if (at(doc, path)?.asset?._ref !== OLD || uses !== 1) {
      throw new Error(`${doc._type}: expected the live form once, at ${path}`);
    }
    console.log(`  ${doc._type}  ${path}  ${OLD} -> ${NEW}`);
  }
  if (!APPLY) {
    console.log("Dry run, nothing written. Re-run with --apply.");
    return;
  }

  const asset = await client.assets.upload("file", body, {
    filename: FILENAME,
    contentType: "application/pdf",
  });
  if (asset._id !== NEW) throw new Error(`uploaded as ${asset._id}, expected ${NEW}`);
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
