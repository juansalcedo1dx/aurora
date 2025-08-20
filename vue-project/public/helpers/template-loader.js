// Contenido de helpers/template-loader.js
const templateCache = new Map();

export async function getTemplate(url) {
    if (!templateCache.has(url)) {
        const response = await fetch(url);
        if (!response.ok) throw new Error(`Error al cargar: ${url}`);
        const text = await response.text();
        const doc = new DOMParser().parseFromString(text, 'text/html');
        templateCache.set(url, doc.body);
    }
    return templateCache.get(url).cloneNode(true);
}