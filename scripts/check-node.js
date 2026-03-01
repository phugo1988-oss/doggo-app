const version = process.versions.node || "";
const major = Number.parseInt(version.split(".")[0], 10);

if (Number.isNaN(major)) {
  console.error("Node-Version konnte nicht erkannt werden.");
  process.exit(1);
}

if (major < 18 || major > 22) {
  console.error(
    `Nicht unterstuetzte Node-Version (${version}). Bitte Node 20 LTS nutzen, z. B. per: nvm install 20 && nvm use 20`
  );
  process.exit(1);
}
