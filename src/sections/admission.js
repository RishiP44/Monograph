const Utils = require('../utils');

module.exports = function(lines) {
    let formatted = '';
    let state = { inList: false };

    lines.forEach(l => {
        const isListItem = /^[•\-\*●]/.test(l);
        const isSubHeader = !isListItem && (l.includes("Eligibility") || 
                           (l.length < 50 && !/[.?!,;]$/.test(l) && l.split(' ').length < 6));

        if (isSubHeader) {
            if (state.inList) { formatted += "</UL>\n"; state.inList = false; }
            formatted += `<H3>${l}</H3>\n`;
        } else {
            formatted += Utils.formatLine(l, state);
        }
    });

    if (state.inList) formatted += "</UL>\n";
    return formatted.trim();
};
