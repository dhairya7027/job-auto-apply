const fs = require("fs");
const path = require("path");
const { draftPendingAnswer } = require("./draft-pending-answers");
const { PENDING_FILE, promotePendingAnswers } = require("../core/answer-ledger");
const { loadProfile } = require("../core/profile-loader");

function resolveProfilePath(baseDir, profilePath) {
    return path.isAbsolute(profilePath) ? profilePath : path.join(baseDir, profilePath);
}

function fillPendingAnswers(baseDir = process.cwd(), profilePath = "profile.json") {
    const pendingPath = path.join(baseDir, PENDING_FILE);
    const resolvedProfilePath = resolveProfilePath(baseDir, profilePath);
    const profile = loadProfile(resolvedProfilePath);
    const pending = JSON.parse(fs.readFileSync(pendingPath, "utf8"));

    let filled = 0;
    let skipped = 0;

    for (const question of Object.keys(pending)) {
        if (pending[question] !== "") {
            continue;
        }

        const answer = draftPendingAnswer(question, profile);
        if (!answer) {
            skipped += 1;
            continue;
        }

        pending[question] = answer;
        filled += 1;
    }

    fs.writeFileSync(pendingPath, `${JSON.stringify(pending, null, 2)}\n`);
    const promotion = promotePendingAnswers(resolvedProfilePath, baseDir);

    return {
        pendingPath,
        filled,
        skipped,
        promotion
    };
}

if (require.main === module) {
    const { syncAndFillPendingAnswers } = require("./sync-pending-answers");
    const result = syncAndFillPendingAnswers(process.cwd());
    process.stdout.write(`${JSON.stringify({ event: "pending_filled", ...result }, null, 2)}\n`);
}

module.exports = { fillPendingAnswers };
