// Publieke toegangssleutel van Web3Forms (bedoeld voor gebruik in de browser).
// Eén plek, zodat de offerte en het contactformulier dezelfde sleutel gebruiken.
export const WEB3FORMS_KEY = "d225a492-154d-4a96-8be2-eaa01d552447";

/** Verstuurt een formulier. Geeft true bij succes, anders false. */
export async function verstuurFormulier(payload: Record<string, string>): Promise<boolean> {
  try {
    const res = await fetch("https://api.web3forms.com/submit", {
      method: "POST",
      headers: { "Content-Type": "application/json", Accept: "application/json" },
      body: JSON.stringify({ access_key: WEB3FORMS_KEY, ...payload }),
    });
    const data = (await res.json().catch(() => null)) as { success?: boolean } | null;
    return res.ok && data?.success !== false;
  } catch {
    return false;
  }
}
