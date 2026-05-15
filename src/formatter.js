/**
 * Monograph Formatter Router
 * Routes formatting requests to specific section handlers.
 */

const Formatter = {
    SECTIONS: {
        1: "Description",
        2: "Admission Requirements",
        3: "Fee Expenses",
        4: "Application Information",
        5: "Employment Opportunities",
        6: "Additional Information",
        7: "CO-OP INFORMATION",
        8: "Learning Outcomes"
    },

    /**
     * Clean and normalize messy text into a standard raw format
     */
    cleanText: function(text) {
        if (!text) return [];
        let rawLines = text.split('\n').map(l => l.trim()).filter(l => l !== '');
        
        // 1. Join split lines (Only join if next line is a clear continuation)
        let joinedLines = [];
        for (let i = 0; i < rawLines.length; i++) {
            let current = rawLines[i];
            
            // Avoid repeating the section title if it's pasted in the content
            if (current.toUpperCase() === 'CO-OP INFORMATION') continue;

            while (i + 1 < rawLines.length) {
                let next = rawLines[i + 1];
                const endsWithPunctuation = /[.?!:;]$/.test(current);
                const nextIsListItem = /^[•\-\*●\.]/.test(next);
                
                // Only join if:
                // 1. Next line starts with lowercase (clear continuation)
                // 2. Current line ends in a common preposition/joining word
                const endsInJoiningWord = /\b(at|visit|on|by|to|for|of|the|and|is|in|with|from|through)\b$/i.test(current);
                const isContinuation = /^[a-z]/.test(next);

                if (isContinuation || (endsInJoiningWord && !nextIsListItem)) {
                    current += ' ' + next;
                    i++;
                } else {
                    break;
                }
            }
            joinedLines.push(current);
        }

        // 2. Contextual bulleting (lines after a colon)
        let bulletedLines = [];
        let shouldBullet = false;
        joinedLines.forEach((line, idx) => {
            if (shouldBullet && !line.includes(':') && line.length < 200) {
                // If it doesn't already have a bullet, add one
                if (!/^[•\-\*●\.]/.test(line)) {
                    bulletedLines.push(`• ${line}`);
                } else {
                    bulletedLines.push(line);
                }
            } else {
                bulletedLines.push(line);
                shouldBullet = line.endsWith(':');
            }
        });

        // 3. Split inline lists
        let cleanedLines = [];
        bulletedLines.forEach((line, idx) => {
            const listSeparator = /\s+[•\-\*●]\s+|\s+\.\s+/;
            const startBullet = /^[•\-\*●]\s*/;
            
            if (listSeparator.test(line) || startBullet.test(line)) {
                const parts = line.split(/\s+[•\-\*●]\s+|\s+\.\s+|(?<=^)[•\-\*●]\s*/).filter(p => p.trim() !== '');
                if (parts.length > 1 || startBullet.test(line)) {
                    parts.forEach(p => cleanedLines.push(`• ${p.trim()}`));
                } else {
                    cleanedLines.push(line);
                }
            } else {
                cleanedLines.push(line);
            }
        });

        return cleanedLines;
    },

    format: function(sectionId, text) {
        const cleanedLines = this.cleanText(text);
        if (cleanedLines.length === 0) return '';

        const sectionMap = {
            1: require('./sections/description'),
            2: require('./sections/admission'),
            4: require('./sections/application'),
            6: require('./sections/additional'),
            7: require('./sections/additional'),
            8: require('./sections/learning_outcomes')
        };

        const handler = sectionMap[parseInt(sectionId)] || require('./sections/default');
        return handler(cleanedLines, parseInt(sectionId));
    }
};

module.exports = Formatter;
