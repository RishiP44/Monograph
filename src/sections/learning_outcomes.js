const Utils = require('../utils');

module.exports = function(lines) {
    if (lines.length === 0) return '';
    let formatted = `<P>${lines[0]}</P>\n<OL>\n`;
    
    lines.slice(1).forEach(l => {
        // Strip leading bullets (•, -, *) and numbers (1., 2., etc)
        const clean = l.replace(/^[•\-\*●\s\.]+/g, '').replace(/^[0-9]+\.\s*/g, '').trim();
        if (clean) {
            formatted += `  <LI>${Utils.wrapLinks(clean)}</LI>\n`;
        }
    });
    
    formatted += `</OL>`;
    return formatted;
};
