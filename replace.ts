import * as fs from 'fs';
import * as path from 'path';

function replaceInFile(filePath: string) {
  const content = fs.readFileSync(filePath, 'utf8');
  let newContent = content;

  // Replace names with RSE names
  newContent = newContent.replace(/MAEIOUR OS CONTROL/g, 'REALITY SYNTHESIS ENGINEERING');
  newContent = newContent.replace(/MAEIOUR OS/gi, 'Reality Synthesis Eng.');
  newContent = newContent.replace(/MAEIOUR KERNEL/g, 'RSE KERNEL');
  newContent = newContent.replace(/MAEIOUR SYSTEM/g, 'RSE SYSTEM');
  newContent = newContent.replace(/Maeiour System/g, 'RSE System');
  newContent = newContent.replace(/M\.A\.E\.I\.O\.U\.R/g, 'M.A.R.M.E.R.M.I.R.M.O.R.M.U.R');

  if (content !== newContent) {
    fs.writeFileSync(filePath, newContent, 'utf8');
    console.log(`Replaced in ${filePath}`);
  }
}

function processPaths(paths: string[]) {
  for (const p of paths) {
    const stat = fs.statSync(p);
    if (stat.isDirectory()) {
      const files = fs.readdirSync(p);
      processPaths(files.map(f => path.join(p, f)));
    } else if (p.endsWith('.tsx') || p.endsWith('.ts')) {
      replaceInFile(p);
    }
  }
}

processPaths(['./src', './server.ts']);