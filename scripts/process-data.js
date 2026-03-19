
const fs = require('fs');
const path = require('path');
const XLSX = require('xlsx');

const DATA_DIR = path.resolve(__dirname, '../../data');
const OUT_DIR = path.resolve(__dirname, '../src/data');
const OUT_FILE = path.join(OUT_DIR, 'products.json');

if (!fs.existsSync(OUT_DIR)) {
    fs.mkdirSync(OUT_DIR, { recursive: true });
}

// Check if data dir exists
if (!fs.existsSync(DATA_DIR)) {
    console.error(`Data directory not found: ${DATA_DIR}`);
    process.exit(1);
}

const files = fs.readdirSync(DATA_DIR).filter(f => f.endsWith('_details.xlsx'));
let allProducts = [];

files.forEach(file => {
    const filePath = path.join(DATA_DIR, file);
    // Extract category name from filename (e.g., "Amouage_details.xlsx" -> "Amouage")
    // Replace underscores with spaces for display
    const categoryName = file.replace('_details.xlsx', '').replace(/_/g, ' ');
    console.log(`Processing ${categoryName}...`);
    
    try {
        const workbook = XLSX.readFile(filePath);
        const sheetName = workbook.SheetNames[0];
        const worksheet = workbook.Sheets[sheetName];
        const jsonData = XLSX.utils.sheet_to_json(worksheet);
        
        jsonData.forEach((row, index) => {
            // Generate a simple ID
            const id = `${categoryName.replace(/[^a-z0-9]/gi, '-').toLowerCase()}-${index}`;
            
            // Clean images
            let images = [];
            if (row.Images) {
                // Split by semicolon and trim
                images = row.Images.split(';').map(s => s.trim()).filter(s => 
                    s.length > 0 && 
                    !s.includes('video_icon') && 
                    !s.includes('add_cart') &&
                    !s.includes('default_cover')
                );
            }
            
            // Basic validation
            if (!row.Title) return;

            allProducts.push({
                id: id,
                category: categoryName,
                title: row.Title,
                description: row.Description || '',
                images: images,
                video: row.Video || '',
                originalUrl: row.URL || ''
            });
        });
    } catch (e) {
        console.error(`Error processing ${file}:`, e.message);
    }
});

fs.writeFileSync(OUT_FILE, JSON.stringify(allProducts, null, 2));
console.log(`Successfully saved ${allProducts.length} products to ${OUT_FILE}`);
