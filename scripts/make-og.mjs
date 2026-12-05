import sharp from 'sharp';
await sharp('public/og-image.svg').png().toFile('public/og-image.png');
console.log('Wrote public/og-image.png');
