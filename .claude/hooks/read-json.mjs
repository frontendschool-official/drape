// Reads the hook's JSON input from stdin and prints one field.
// Usage: node read-json.mjs tool_input.file_path
let raw = "";
process.stdin.on("data", (c) => (raw += c));
process.stdin.on("end", () => {
  try {
    const value = process.argv[2]
      .split(".")
      .reduce((o, k) => (o == null ? o : o[k]), JSON.parse(raw));
    process.stdout.write(value == null ? "" : String(value));
  } catch {
    process.stdout.write("");
  }
});
