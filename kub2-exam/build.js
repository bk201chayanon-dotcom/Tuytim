// Inline questions.js into index.html → kub2-mock-exam.html (one file, works offline)
// Usage: node kub2-exam/build.js
const fs = require('fs');
const path = require('path');

const dir = __dirname;
const html = fs.readFileSync(path.join(dir, 'index.html'), 'utf8');
const js = fs.readFileSync(path.join(dir, 'questions.js'), 'utf8');
const tag = '<script src="questions.js"></script>';

if (!html.includes(tag)) throw new Error('questions.js script tag not found in index.html');
if (js.includes('</script')) throw new Error('questions.js must not contain a closing script tag');

const out = html.replace(tag, () => '<script>\n' + js + '\n</script>');
fs.writeFileSync(path.join(dir, 'kub2-mock-exam.html'), out);
console.log('wrote kub2-exam/kub2-mock-exam.html (' + Math.round(out.length / 1024) + ' KB)');
