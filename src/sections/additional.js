const Utils = require('../utils');

module.exports = function(lines, sectionId) {
    // Check if we should apply CO-OP formatting
    // Force for Section 7, or detect for Section 6 if "CO-OP" is mentioned
    const hasCoop = (sectionId === 7) || lines.some(l => l.toUpperCase().includes('CO-OP'));
    
    let formatted = '';
    let state = { inList: false };
    let startIdx = 0;

    if (hasCoop) {
        formatted = `<P><STRONG>CO-OP INFORMATION </STRONG><BR>\n`;
        // Merge first line into header
        let firstPart = Utils.formatLine(lines[0], state);
        formatted += firstPart.replace('<P>', '').trim();
        startIdx = 1;
    }

    for (let i = startIdx; i < lines.length; i++) {
        formatted += Utils.formatLine(lines[i], state);
    }
    
    if (state.inList) formatted += "</UL>\n";

    return formatted.trim();
};
