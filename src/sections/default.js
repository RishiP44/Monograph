const Utils = require('../utils');

module.exports = function(lines) {
    let formatted = '';
    let state = { inList: false };

    lines.forEach(l => {
        formatted += Utils.formatLine(l, state);
    });

    if (state.inList) formatted += "</UL>\n";
    return formatted.trim();
};
