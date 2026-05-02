/**
 * Generates a shareable URL by encoding the input data into a Base64 string.
 * Useful for saving or sharing specific calculation scenarios.
 */
export const generateShareLink = (inputs) => {
    try {
        // Encode inputs object to a Base64 string for a clean URL structure
        const params = btoa(JSON.stringify(inputs));
        const url = new URL(window.location.href);
        url.searchParams.set('data', params);
        return url.toString();
    } catch (error) {
        console.error("Error generating share link:", error);
        return window.location.href;
    }
};

/**
 * Parses the shared data from the URL query parameters.
 * Returns the original inputs object or null if no data is found/valid.
 */
export const parseShareLink = () => {
    const params = new URLSearchParams(window.location.search).get('data');
    if (!params) return null;

    try {
        // Decode the Base64 string back into a JSON object
        return JSON.parse(atob(params));
    } catch (e) {
        console.error("Invalid share link data:", e);
        return null;
    }
};