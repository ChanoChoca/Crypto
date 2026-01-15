"use server";

export async function createTransakSession() {
  const tokenRes = await fetch(
    "https://api-stg.transak.com/partners/api/v2/refresh-token",
    {
      method: "POST",
      headers: {
        accept: "application/json",
        "api-secret": process.env.TRANSAK_API_SECRET!,
        "content-type": "application/json",
      },
      body: JSON.stringify({
        apiKey: process.env.TRANSAK_API_KEY,
      }),
    }
  );

  const tokenJson = await tokenRes.json();
  const accessToken = tokenJson.data.accessToken;

  const sessionRes = await fetch(
    `${process.env.TRANSAK_ENV}/api/v2/auth/session`,
    {
      method: "POST",
      headers: {
        accept: "application/json",
        "access-token": accessToken,
        "content-type": "application/json",
      },
      body: JSON.stringify({
        widgetParams: {
          apiKey: process.env.TRANSAK_API_KEY!,
          referrerDomain: "crypto.flashpage.com.ar",
          cryptoCurrencyCode: "USDC",
          fiatCurrency: "USD",
        },
      }),
    }
  );

  const sessionJson = await sessionRes.json();

  return sessionJson.data.widgetUrl;
}
