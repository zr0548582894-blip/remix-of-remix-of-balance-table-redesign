import { createFileRoute } from "@tanstack/react-router";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "SmartBag — תיק קל יותר מתחיל במערכת השעות" },
      { name: "description", content: "מסע בארבע תחנות ושולחן איזון אינטראקטיבי לחלוקה חכמה של משקל התיק." },
      { property: "og:title", content: "SmartBag — שולחן האיזון" },
      { property: "og:description", content: "אותם שיעורים, חלוקה חכמה יותר ותיק קל יותר ביום העמוס." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Index,
});

function Index() {
  return (
    <iframe
      src="/smartbag.html"
      title="SmartBag — המסע לתיק קל יותר"
      style={{ display: "block", width: "100%", height: "100dvh", border: 0 }}
    />
  );
}
