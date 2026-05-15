/**
 * Shared utilities for section formatters
 */

const Utils = {
    wrapLinks: function(str) {
        if (!str) return '';
        // 1. Standard URL detection (http/https/www)
        let processed = str.replace(/(https?:\/\/[^\s]+|www\.[^\s]+)/gi, (match) => {
            let url = match.replace(/[.,;:]+$/, '');
            let punctuation = match.substring(url.length);
            let href = url.startsWith('www.') ? `https://${url}` : url;
            return `<A class="mceNoEditor" href="${href}" target="_blank" mce_href="${href}">${url}</A>${punctuation}`;
        });

        // 2. Specific Monograph Link detection (e.g. ontariocolleges.ca)
        const commonLinks = [
            { text: "OntarioColleges.ca", url: "https://www.ontariocolleges.ca" },
            { text: "International Application Portal", url: "https://algonquincollege.my.site.com/myac360/s/" }
        ];

        commonLinks.forEach(link => {
            const regex = new RegExp(`(?<!href=")${link.text}`, 'gi');
            processed = processed.replace(regex, `<A class="mceNoEditor" href="${link.url}" target="_blank" mce_href="${link.url}">${link.text}</A>`);
        });

        return processed;
    },

    /**
     * Intelligently formats a line as either a list item (if part of a list) or a paragraph.
     * Manages the <UL> state.
     */
    formatLine: function(line, state) {
        const isListItem = /^[•\-\*●]/.test(line);
        let result = '';

        if (isListItem) {
            if (!state.inList) {
                result += "<UL>\n";
                state.inList = true;
            }
            const cleanItem = line.replace(/^[•\-\*●]\s*/, '');
            result += `  <LI>${this.wrapLinks(cleanItem)}</LI>\n`;
        } else {
            if (state.inList) {
                result += "</UL>\n";
                state.inList = false;
            }
            // Check for specific phrases that should be bolded
            let cleanLine = this.wrapLinks(line);
            
            // Bold sentences starting with "Please note" or "Note:"
            const boldRegex = /(^|[\s.?!])((Please note|Note:)[^.?!]+([.?!]|$))/gi;
            cleanLine = cleanLine.replace(boldRegex, (match, p1, p2) => {
                return p1 + `<STRONG>${p2.trim()}</STRONG>`;
            });

            result += `<P>${cleanLine}</P>\n`;
        }
        return result;
    }
};

module.exports = Utils;
