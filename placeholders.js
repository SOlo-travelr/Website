// Editing aid: marks any text still in [square brackets] in yellow.
// The marks disappear as you replace the text. Remove the <script> tag before launch.
if (window.CSS && CSS.highlights) {
  const ranges = [];
  const walker = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT);
  while (walker.nextNode()) {
    const node = walker.currentNode;
    if (node.parentElement.closest('script')) continue;
    for (const match of node.data.matchAll(/\[[^\]]+\]/g)) {
      const range = new Range();
      range.setStart(node, match.index);
      range.setEnd(node, match.index + match[0].length);
      ranges.push(range);
    }
  }
  CSS.highlights.set('placeholder', new Highlight(...ranges));
}
