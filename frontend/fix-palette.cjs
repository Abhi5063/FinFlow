const fs = require('fs');
const path = require('path');

const srcDir = path.join(__dirname, 'src');

const replaceInFile = (filePath) => {
  let content = fs.readFileSync(filePath, 'utf8');
  let originalContent = content;

  // Background colors
  content = content.replace(/bg-\[\#Fcfcfc\]/g, 'bg-[#FDFBF7]');
  content = content.replace(/dark:bg-\[\#0a0a0a\]/g, 'dark:bg-[#1C1917]');
  
  // Text colors
  content = content.replace(/text-\[\#1a1a1a\]/g, 'text-[#0F172A]');
  content = content.replace(/dark:text-\[\#f2f2f2\]/g, 'dark:text-[#F8FAFC]');

  // Backgrounds for buttons/cards
  content = content.replace(/bg-\[\#1a1a1a\]/g, 'bg-[#0F172A]');
  content = content.replace(/dark:bg-\[\#f2f2f2\]/g, 'dark:bg-[#F8FAFC]');
  
  // Text on buttons
  content = content.replace(/text-\[\#f2f2f2\]/g, 'text-[#F8FAFC]');
  content = content.replace(/dark:text-\[\#1a1a1a\]/g, 'dark:text-[#0F172A]');

  // Borders
  content = content.replace(/border-\[\#1a1a1a\]/g, 'border-[#0F172A]');
  content = content.replace(/dark:border-\[\#f2f2f2\]/g, 'dark:border-[#F8FAFC]');

  // Replace heavy roundings with standard xl
  content = content.replace(/rounded-\[2rem\]/g, 'rounded-xl');
  content = content.replace(/rounded-3xl/g, 'rounded-xl');
  content = content.replace(/rounded-2xl/g, 'rounded-xl');
  
  // Make sure glass-card has shadow-sm instead of shadow-md or shadow-xl
  content = content.replace(/shadow-xl/g, 'shadow-sm');
  content = content.replace(/shadow-2xl/g, 'shadow-sm');
  content = content.replace(/shadow-lg/g, 'shadow-sm');

  // Change primary action buttons to use the Teal color
  // We can specifically look for the old monochrome button patterns:
  // "bg-[#0F172A] text-white dark:bg-[#F8FAFC] dark:text-[#0F172A]"
  // Well, earlier it was bg-[#1a1a1a] which just became bg-[#0F172A]
  // We will leave them as slate for secondary things, but if we want them teal, we could change them. Slate is fine and premium.

  if (content !== originalContent) {
    fs.writeFileSync(filePath, content, 'utf8');
    console.log(`Updated ${path.basename(filePath)}`);
  }
};

const walkSync = (dir) => {
  const files = fs.readdirSync(dir);
  for (const file of files) {
    const filePath = path.join(dir, file);
    const stat = fs.statSync(filePath);
    if (stat.isDirectory()) {
      walkSync(filePath);
    } else if (filePath.endsWith('.jsx')) {
      replaceInFile(filePath);
    }
  }
};

walkSync(srcDir);
console.log('Done fixing palette!');
