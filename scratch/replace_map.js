const fs = require('fs');
const path = 'src/components/GlobalPresence/GlobalPresence.jsx';
let lines = fs.readFileSync(path, 'utf8').split('\n');
const start = lines.findIndex(l => l.includes('{/* Official Unchanged World Map Background Asset */}'));
const end = lines.findIndex((l, i) => i > start && l.includes('</AnimatePresence>'));
if (start !== -1 && end !== -1) {
    const replacement = `              {/* Glowing Globe Video */}
              <video 
                src={globeVideo} 
                autoPlay 
                loop 
                muted 
                playsInline 
                className="absolute inset-0 w-full h-full object-contain filter drop-shadow-[0_0_25px_rgba(0,229,255,0.15)] pointer-events-none"
              />`;
    lines.splice(start, end - start + 1, replacement);
    fs.writeFileSync(path, lines.join('\n'));
    console.log('Successfully replaced map with video');
} else {
    console.error('Could not find boundaries');
}
