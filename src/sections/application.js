const Utils = require('../utils');

module.exports = function(lines) {
    let formatted = '';
    let currentLine = 0;

    if (lines.length === 0) return '';

    formatted += `<H3>${lines[currentLine++]}\n<BR>\n`;
    
    if (currentLine < lines.length) {
        let codeLine = lines[currentLine++];
        let codeMatch = codeLine.match(/(Program Code\s+[A-Z0-9]+)(.*)/i);
        if (codeMatch) {
            formatted += `${codeMatch[1]}</H3>\n`;
            if (codeMatch[2].trim()) {
                formatted += `<P>${Utils.wrapLinks(codeMatch[2].trim())}</P>\n`;
            }
        } else {
            formatted += `${codeLine}</H3>\n`;
        }
    }

    let addressBlock = [];
    while (currentLine < lines.length) {
        let l = lines[currentLine];
        const isAddressLine = (l.includes(".ca") || /\d+/.test(l) || l.split(' ').length < 4) && 
                            !/[.?!]$/.test(l);

        if (isAddressLine) {
            addressBlock.push(Utils.wrapLinks(l));
            currentLine++;
        } else {
            break;
        }
    }

    if (addressBlock.length > 0) {
        formatted += `<P>${addressBlock.join(' <BR>\n')} </P>\n`;
    }

    while (currentLine < lines.length) {
        formatted += `<P>${Utils.wrapLinks(lines[currentLine++])}</P>\n`;
    }

    return formatted.trim();
};
