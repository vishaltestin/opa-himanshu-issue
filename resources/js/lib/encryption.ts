export const encryptPayload = async (plainText: string): Promise<string> => {
    try {
        // 1. Get the raw base64 string from env (now without any headers!)
        const rawKey = import.meta.env.VITE_PUBLIC_RSA_KEY || '';

        // 2. Just remove any accidental spaces or newlines
        const b64 = rawKey.replace(/\s/g, '');           

        // 3. Convert the clean Base64 string into a raw binary buffer
        const binaryDerString = window.atob(b64);
        const binaryDer = new Uint8Array(binaryDerString.length);
        for (let i = 0; i < binaryDerString.length; i++) {
            binaryDer[i] = binaryDerString.charCodeAt(i);
        }

        // 4. Load it into the browser's native Web Crypto engine
        const publicKey = await window.crypto.subtle.importKey(
            "spki",
            binaryDer.buffer,
            { name: "RSA-OAEP", hash: "SHA-1" },
            true,
            ["encrypt"]
        );

        // 5. Encrypt the password using modern OAEP padding
        const encoded = new TextEncoder().encode(plainText);
        const encryptedBuffer = await window.crypto.subtle.encrypt(
            { name: "RSA-OAEP" },
            publicKey,
            encoded
        );

        // 6. Convert back to Base64 to send to Laravel
        const encryptedBytes = new Uint8Array(encryptedBuffer);
        return window.btoa(String.fromCharCode(...encryptedBytes));

    } catch (error) {
        console.error("Encryption failed", error);
        throw new Error("Failed to secure payload");
    }
};