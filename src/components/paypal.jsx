"use client";

import { useState } from "react";

export function PayPalSupport() {
    const [copied, setCopied] = useState(false);
    const email = "amjadymcmb@gmail.com";

    const handleSupport = () => {
        navigator.clipboard.writeText(email);
        setCopied(true);
        setTimeout(() => setCopied(false), 3000);
        window.open("https://paypal.com", "_blank", "noopener,noreferrer");
    };

    return (
        <p className="paypal">
            This site is 100% ad-free. Support my work on PayPal:{" "}
            <button type="button" onClick={handleSupport}>
                {copied ? "Email copied! Opening PayPal..." : email}
            </button>
        </p>
    );
}
