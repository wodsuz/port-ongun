// Live chat through Crisp. Off until the setting exists at build time.
const websiteId = process.env.NEXT_PUBLIC_CRISP_WEBSITE_ID;
export const chatEnabled = Boolean(websiteId);

type CrispWindow = { $crisp?: unknown[]; CRISP_WEBSITE_ID?: string };

let loading: Promise<void> | null = null;

const loadCrisp = () => {
  loading ??= new Promise<void>((resolve, reject) => {
    const w = window as unknown as CrispWindow;
    w.$crisp = [];
    w.CRISP_WEBSITE_ID = websiteId;
    const script = document.createElement("script");
    script.src = "https://client.crisp.chat/l.js";
    script.async = true;
    script.onload = () => resolve();
    script.onerror = () => {
      // Lets the visitor try again.
      loading = null;
      script.remove();
      reject(new Error("The chat did not load"));
    };
    document.head.appendChild(script);
  });
  return loading;
};

/** Loads the chat on the first click only, so Crisp gets no data and sets no cookies before that. */
export const openChat = async () => {
  if (!chatEnabled) return;
  await loadCrisp();
  (window as unknown as CrispWindow).$crisp?.push(["do", "chat:open"]);
};
