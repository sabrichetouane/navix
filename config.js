// ===== NAVIX site settings — edit these values =====
window.SITE_CONFIG = {
  // WhatsApp number, international format, digits only (216 = Tunisia)
  whatsapp: "21652488485",
  instagram: "https://instagram.com/",

  // Hero video under "Produit عليك / Résultats علينا" (16:9). Videos live in the public Vercel Blob store navix-blob.
  // heroVideo = desktop file, heroVideoMobile = lighter file for phones (optional).
  // Set heroVideo to "" to show the empty logo frame instead.
  heroVideo: "https://hmyy2d5h6m5kmdgj.public.blob.vercel-storage.com/navix-edit-v2-720.mp4",
  heroVideoMobile: "https://hmyy2d5h6m5kmdgj.public.blob.vercel-storage.com/navix-edit-v2-720.mp4",
  heroPoster: "assets/vd/navix-edit-v2.jpg",

  // Supabase — stores the contact form leads (table "leads", see supabase-setup.sql).
  // Project "navix" (sabrichetouane's Org). Key = the publishable key from Settings > API Keys.
  // It is meant to be public; the table rules only let visitors ADD a lead.
  // While these are empty, the form falls back to opening WhatsApp.
  supabase: {
    url: "https://slqroovnfrqnalzmkiol.supabase.co",
    anonKey: "sb_publishable_Xn_qES97YiEWj95haW-RnQ_b_YIx3-N"
  }
};
