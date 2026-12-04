export { cn } from "cn"



export async function encryptPassword(password: string, publicKeyPem: string): Promise<string> {
    const body = publicKeyPem
        .replace(/-----BEGIN PUBLIC KEY-----/g, "")
        .replace(/-----END PUBLIC KEY-----/g, "")
        .replace(/\s/g, "");

    const publicKey = await crypto.subtle.importKey(
        "spki",
        Uint8Array.from(atob(body), ch => ch.charCodeAt(0)),
        { name: "RSA-OAEP", hash: "SHA-256" },
        false,
        ["encrypt"]
    );

    const encrypted = await crypto.subtle.encrypt(
        { name: "RSA-OAEP" },
        publicKey,
        new TextEncoder().encode(password)
    );

    return btoa(String.fromCharCode(...new Uint8Array(encrypted)));
}