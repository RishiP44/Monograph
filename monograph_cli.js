const readline = require('readline');

const rl = readline.createInterface({
    input: process.stdin,
    output: process.stdout
});

const Formatter = require('./src/formatter');

const SECTIONS = Formatter.SECTIONS;

function showMenu() {
    console.log('\n=== Monograph Formatter CLI ===');
    Object.entries(SECTIONS).forEach(([key, value]) => {
        console.log(`${key}) ${value}`);
    });
    console.log('9) Exit');
}

async function getMultiLineInput(promptText) {
    console.log(promptText);
    console.log('(Paste your text, then type "END" on a new line to finish)');
    
    return new Promise((resolve) => {
        let lines = [];
        const onLine = (line) => {
            if (line.trim().toUpperCase() === 'END') {
                rl.off('line', onLine);
                resolve(lines.join('\n'));
            } else {
                lines.push(line);
            }
        };
        rl.on('line', onLine);
    });
}

function formatText(choice, text) {
    return Formatter.format(choice, text);
}

async function start() {
    while (true) {
        showMenu();
        const choice = await new Promise(resolve => rl.question('\nSelect Section (1-9): ', resolve));

        if (choice === '9') {
            rl.close();
            process.exit(0);
        }

        if (!SECTIONS[choice]) {
            console.log('Invalid choice.');
            continue;
        }

        const rawText = await getMultiLineInput(`\nPaste text for [${SECTIONS[choice]}]:`);
        
        // Show Cleaned Version first
        const cleaned = Formatter.cleanText(rawText);
        console.log('\n--- CLEANED INPUT (FOR VERIFICATION) ---');
        console.log(cleaned.join('\n'));
        console.log('----------------------------------------');

        const result = Formatter.format(choice, rawText);

        console.log('\n--- FINAL HTML OUTPUT ---');
        console.log(result);
        console.log('-------------------------\n');

        const cont = await new Promise(resolve => rl.question('Continue? (y/n): ', resolve));
        if (cont.toLowerCase() !== 'y') {
            rl.close();
            process.exit(0);
        }
    }
}

start();
