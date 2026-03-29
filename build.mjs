import fs from 'fs';
import path from 'path';

const pagesDir = './pages';
const publicDir = './';
const templatePath = './template.html';

const template = fs.readFileSync(templatePath, 'utf8');

fs.readdirSync(pagesDir).forEach(async (file) => {
    if (file.endsWith('.js') || file.endsWith('.mjs')) {
        const { default: page } = await import(`./pages/${file}`);
        let html = template;
        
        html = html.replace(/%%META_TITLE%%/g, page.title || 'A+ Electrical Services Inc.');
        html = html.replace(/%%META_DESC%%/g, page.description || '');
        html = html.replace(/%%SLUG_URL%%/g, page.slug ? `${page.slug}.html` : 'index.html');
        html = html.replace(/%%PAGE_CONTENT%%/g, page.content || '');

        const outName = page.slug === 'index' ? 'index.html' : `${page.slug}.html`;
        fs.writeFileSync(path.join(publicDir, outName), html);
        console.log(`Built ${outName}`);
    }
});
