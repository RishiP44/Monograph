const Utils = require('../utils');

module.exports = function(lines) {
    let formatted = '';
    let state = { inList: false };

    lines.forEach((l, i) => {
        if (i === 0) {
            formatted += `<P><STRONG>${l}</STRONG></P>\n`;
        } else {
            formatted += Utils.formatLine(l, state);
        }
    });

    if (state.inList) formatted += "</UL>\n";
    return formatted.trim();
};
