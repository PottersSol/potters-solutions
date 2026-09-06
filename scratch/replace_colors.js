const fs = require('fs');
const path = require('path');

function replaceColors(dir) {
    const files = fs.readdirSync(dir);
    for (const file of files) {
        const fullPath = path.join(dir, file);
        if (fs.statSync(fullPath).isDirectory()) {
            replaceColors(fullPath);
        } else if (fullPath.endsWith('.jsx')) {
            let content = fs.readFileSync(fullPath, 'utf8');
            content = content
                .replace(/#182B8C/gi, '#0A1128')
                .replace(/#10246F/gi, '#060B19')
                .replace(/#0B132B/gi, '#03050C')
                .replace(/#2E6BFF/gi, '#00E5FF')
                .replace(/#1C36B3/gi, '#00B8D9')
                .replace(/bg-\[#FFFFFF\]/gi, 'bg-[#0C1838]')
                .replace(/bg-\[#F8FAFC\]/gi, 'bg-[#081024]')
                .replace(/#4A5568/gi, '#94A3B8')
                .replace(/#163035/gi, '#00E5FF');
            fs.writeFileSync(fullPath, content);
        }
    }
}
replaceColors('./src');
console.log('Colors replaced successfully.');
