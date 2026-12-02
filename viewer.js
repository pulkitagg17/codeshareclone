const get = id => document.getElementById(id);
const code = get("code");
const copy = get("copy");
get("title").textContent = snippet.title;
document.title = snippet.title + " · Codeshare";
get("file").textContent = snippet.file;
get("language").textContent = snippet.language;
const count = snippet.source.split(/\r\n|\r|\n/).length;
get("numbers").textContent = Array.from({ length: count }, (_, i) => i + 1).join("\n");
get("lines").textContent = count + (count === 1 ? " line" : " lines");
if (snippet.language === "Java") {
  const tokens = /(?<comment>\/\/[^\n]*)|(?<string>"(?:\\.|[^"\\])*"|'(?:\\.|[^'\\])*')|(?<keyword>\b(?:import|class|public|static|void|int|double|boolean|char|new|for|while|return|if|else|break|true|false)\b)|(?<call>\b[A-Za-z_$][\w$]*(?=\())/g;
  let offset = 0;
  for (const token of snippet.source.matchAll(tokens)) {
    code.append(snippet.source.slice(offset, token.index));
    const span = document.createElement("span");
    span.className = Object.keys(token.groups).find(group => token.groups[group] !== undefined);
    span.textContent = token[0];
    code.append(span);
    offset = token.index + token[0].length;
  }
  code.append(snippet.source.slice(offset));
} else {
  code.textContent = snippet.source;
}
copy.disabled = false;
let reset;
copy.addEventListener("click", async () => {
  clearTimeout(reset);
  get("status").textContent = "";
  try {
    await navigator.clipboard.writeText(snippet.source);
    copy.lastElementChild.textContent = "Copied!";
    get("status").textContent = "Code copied to clipboard.";
    reset = setTimeout(() => {
      copy.lastElementChild.textContent = "Copy code";
      get("status").textContent = "";
    }, 2000);
  } catch {
    const range = document.createRange();
    range.selectNodeContents(code);
    const selection = window.getSelection();
    selection.removeAllRanges();
    selection.addRange(range);
    copy.lastElementChild.textContent = "Copy code";
    get("status").textContent = "Code selected. Use your device’s Copy command.";
  }
});

document.querySelector(snippet === lessons.strings ? 'a[href="#strings"]' : 'a[href="#arrays"]').setAttribute("aria-current", "page");
window.addEventListener("hashchange", () => location.reload());
