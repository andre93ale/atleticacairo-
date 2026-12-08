"use client";

import { useEffect } from "react";

export default function TrackingScripts() {
  useEffect(() => {
    const loadScripts = () => {
      // 1. Evita duplicati se il componente si rimonta o se già caricato
      if (document.getElementById("iubenda-cs-script")) return;

      // 2. Configurazione globale Iubenda
      const w = window as unknown as {
        _iub: {
          csConfiguration?: Record<string, unknown>;
        };
      };
      w._iub = w._iub || {};
      w._iub.csConfiguration = {
        askConsentAtCookiePolicyUpdate: true,
        enableFadp: true,
        enableLgpd: true,
        enableUspr: true,
        fadpApplies: true,
        floatingPreferencesButtonDisplay: "bottom-left",
        perPurposeConsent: true,
        siteId: 3351496,
        usprApplies: true,
        whitelabel: false,
        cookiePolicyId: 78735775,
        lang: "it",
        cookiePolicyUrl: `${window.location.origin}/privacy-e-cookies`,
        privacyPolicyUrl: `${window.location.origin}/termini-e-condizioni`,
        privacyPolicyNoticeAtCollectionUrl: `${window.location.origin}/termini-e-condizioni`,
        banner: {
          acceptButtonDisplay: true,
          closeButtonDisplay: false,
          customizeButtonDisplay: true,
          explicitWithdrawal: true,
          listPurposes: true,
          position: "float-top-center",
          rejectButtonDisplay: true,
          showPurposesToggles: true,
        },
      };

      // 3. Carica GPP Stub di Iubenda
      const stubScript = document.createElement("script");
      stubScript.src = "https://cdn.iubenda.com/cs/gpp/stub.js";
      document.head.appendChild(stubScript);

      // 4. Carica Cookie Solution principale di Iubenda
      const csScript = document.createElement("script");
      csScript.id = "iubenda-cs-script";
      csScript.src = "https://cdn.iubenda.com/cs/iubenda_cs.js";
      csScript.charset = "UTF-8";
      csScript.async = true;
      document.head.appendChild(csScript);

      // 5. Carica Google Analytics (GA4)
      const gaScript = document.createElement("script");
      gaScript.src =
        "https://www.googletagmanager.com/gtag/js?id=UA-78457588-1";
      gaScript.async = true;
      document.head.appendChild(gaScript);

      const gaConfig = document.createElement("script");
      gaConfig.innerHTML = `
        window.dataLayer = window.dataLayer || [];
        function gtag(){dataLayer.push(arguments);}
        gtag('js', new Date());
        gtag('config', 'G-7DM10JYDWX');
      `;
      document.head.appendChild(gaConfig);
    };

    // Avvia dopo 1.5 secondi oppure subito alla prima interazione dell'utente
    const timer = setTimeout(loadScripts, 1500);
    const events = ["scroll", "mousemove", "touchstart", "keydown"];
    events.forEach((evt) =>
      window.addEventListener(evt, loadScripts, { once: true, passive: true }),
    );

    return () => {
      clearTimeout(timer);
      events.forEach((evt) => window.removeEventListener(evt, loadScripts));
    };
  }, []);

  return null;
}
