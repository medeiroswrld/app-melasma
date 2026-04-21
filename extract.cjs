const fs = require('fs');
const path = require('path');
const pdf = require('pdf-parse');

const pdfDir = path.join(__dirname, 'src', 'pdfs');
const outDir = path.join(__dirname, 'extracted_texts');

if (!fs.existsSync(outDir)){
    fs.mkdirSync(outDir);
}

const files = [
    'Capitulo-1-Os-Chas-da-Desintoxicacao-Silenciosa.pdf',
    'Capitulo-3-Rotina-Diaria-Contra-o-Efeito-Rebote.pdf',
    'Capitulo-4-Contraindicacoes-e-Cuidados.pdf',
    'Cremes-Naturais-para-Melasma.pdf',
    'Protocolo-de-30-Dias.pdf'
];

async function processFiles() {
    for (const file of files) {
        const filePath = path.join(pdfDir, file);
        let dataBuffer = fs.readFileSync(filePath);
        try {
            const data = await pdf(dataBuffer);
            const outFile = path.join(outDir, file.replace('.pdf', '.txt'));
            fs.writeFileSync(outFile, data.text);
            console.log(`Extracted: ${file}`);
        } catch (e) {
            console.error(`Error on ${file}:`, e);
        }
    }
}

processFiles();
