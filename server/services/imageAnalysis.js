import sharp from 'sharp';

/**
 * Heuristic image analysis service
 * Uses pixel data to estimate skin conditions
 */
export const analyzeImage = async (imageBuffer) => {
    try {
        const image = sharp(imageBuffer);
        const metadata = await image.metadata();

        // 1. Get stats for luminance (Oiliness/Dryness)
        const { channels } = await image.stats();
        const [r, g, b] = channels;

        // Luminance (approx): 0.299R + 0.587G + 0.114B
        const avgLuminance = (r.mean * 0.299 + g.mean * 0.587 + b.mean * 0.114);

        // Oiliness score based on brightness (heuristic: higher brightness => shine/oil)
        // Scale: 0-100
        const oiliness = Math.min(100, Math.max(0, (avgLuminance / 255) * 100));

        // Redness score based on R channel dominance
        // We check if R is higher than G and B significantly
        const rednessRatio = r.mean / ((g.mean + b.mean) / 2 || 1);
        const redness = Math.min(100, Math.max(0, (rednessRatio - 1) * 200));

        // Texture score based on edge detection (roughness)
        // We use a Sobel-like approach via sharp.convolve or just standard edge detection
        const edgeData = await image
            .greyscale()
            .convolve({
                width: 3,
                height: 3,
                kernel: [-1, -1, -1, -1, 8, -1, -1, -1, -1]
            })
            .stats();

        // Higher average value in edge-detected image suggests more texture/roughness
        const texture = Math.min(100, Math.max(0, (edgeData.channels[0].mean / 50) * 100));

        // Dryness (inverse of oiliness, but also factor in low contrast)
        const dryness = Math.max(0, 100 - oiliness);

        return {
            oiliness: Math.round(oiliness),
            dryness: Math.round(dryness),
            redness: Math.round(redness),
            texture: Math.round(texture)
        };
    } catch (err) {
        console.error('Image analysis error:', err);
        throw new Error('Failed to analyze image');
    }
};
