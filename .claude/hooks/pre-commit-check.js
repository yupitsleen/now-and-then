// Blocks git commit if any unit tests are failing.
// Claude Code PreToolUse hook — receives Bash tool input via stdin as JSON.
let raw = '';
process.stdin.on('data', chunk => (raw += chunk));
process.stdin.on('end', () => {
  try {
    const input = JSON.parse(raw);
    // PreToolUse payload nests the command under tool_input.
    if (!/git\s+commit/.test(input.tool_input?.command ?? '')) process.exit(0);

    const { execSync } = require('child_process');
    console.log('Running unit tests affected by this commit...');
    try {
      // npm test also runs playwright; unit tests only. npx (not rtk) so it works on any machine.
      // --changed walks the module graph from the files modified against HEAD, so editing
      // the timeline doesn't re-run the Resources page tests (4 files instead of 79).
      // --passWithNoTests guards a docs-only commit against a future vitest defaulting to
      // exit 1 on an empty selection. The full suite still runs in CI
      // (.github/workflows/pr-checks.yml), which is what catches anything this misses.
      execSync('npx vitest run --changed HEAD --passWithNoTests', { stdio: 'inherit' });
      console.log('Affected tests passed. Proceeding with commit.');
    } catch {
      console.error('\nTests failed. Fix all failing tests before committing.');
      process.exit(2);
    }
  } catch {
    // Non-JSON or parse error — don't block
  }
});
