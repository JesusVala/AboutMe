// deploy.ts
import { exec } from "https://deno.land/x/exec@0.0.5/mod.ts";

// 1. Create a safe wrapper that STOPS the script if a command fails.
// This ensures we never accidentally run `git rm` on the wrong branch.
async function runSafe(cmd: string, ignoreError = false) {
  const result = await exec(cmd);
  if (!result.status.success && !ignoreError) {
    throw new Error(`Command failed: ${cmd}`);
  }
  return result;
}

async function deploy() {
  const branchName = "cloudflare-pages";
  const buildDir = "client/dist"; // Change this if your build directory is different

  try {
    console.log("Building the project...");
    await runSafe("deno task build");

    // 2. Safely delete the local branch if it exists from a previous run.
    // We set ignoreError to true in case this is the first run and it doesn't exist yet.
    console.log(`Cleaning up old local branch...`);
    await runSafe(`git branch -D ${branchName}`, true);

    // 3. Create the new orphan branch. If this fails, the runSafe wrapper STOPS the script.
    console.log(`Creating new branch: ${branchName}`);
    await runSafe(`git checkout --orphan ${branchName}`);

    console.log("Cleaning up files...");
    await runSafe("git rm -rf .");
    await runSafe(`mv ${buildDir}/* .`); // Move build files to the root
    await runSafe(`rm -rf ${buildDir}`); // Remove the build directory

    console.log("Committing build files...");
    await runSafe("git add .");
    await runSafe('git commit -m "Deploy to cloudflare-pages"');

    console.log(`Pushing ${branchName} to remote...`);
    await runSafe(`git push origin ${branchName} --force`);

    console.log("Switching back to the master branch...");
    await runSafe("git checkout master");

    console.log(`Deployed to ${branchName} successfully!`);
  } catch (error) {
    // 4. Catch the error and attempt to recover the working directory
    console.error("\nDeployment stopped due to an error:", error.message);
    console.log("Attempting to safely return to master...");
    await exec("git checkout master").catch(() => {});
  }
}

deploy();