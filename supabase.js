// Saves form submissions to Supabase (table "leads").
// Only activates once config.js has a Supabase url + anon key.
// Uses the REST API directly: no library to load, nothing slows the page down.
(() => {
  const cfg = (window.SITE_CONFIG || {}).supabase || {};
  if (!cfg.url || !cfg.anonKey) return;

  const endpoint = cfg.url.replace(/\/+$/, '') + '/rest/v1/leads';

  window.saveLead = async (d) => {
    const res = await fetch(endpoint, {
      method: 'POST',
      headers: {
        'apikey': cfg.anonKey,
        'Content-Type': 'application/json',
        'Prefer': 'return=minimal', // visitors can't read the table back
      },
      body: JSON.stringify({
        name: d.name,
        whatsapp: d.whatsapp,
        business_type: d.businessType || null,
        ecom_type: d.ecomType || null,
        running_ads: d.runningAds || null,
        call_time: d.callTime || null,
        has_footage: d.hasFootage || null,
        pack: d.pack || null,
        page: (d.page || '').slice(0, 500),
      }),
    });
    if (!res.ok) throw new Error('Supabase ' + res.status + ': ' + (await res.text()));
  };
})();
