import { useEffect } from "react";
import { useLocation } from "wouter";
import { getSeo, renderSeoTags } from "@shared/seo";

/** Хуудас солигдоход <head>-ийн SEO tag-уудыг шинэчилнэ (эхний ачаалалтад server оруулсан байна) */
export function Seo() {
  const [location] = useLocation();

  useEffect(() => {
    document.head.querySelectorAll("[data-seo]").forEach((el) => el.remove());
    document.head.insertAdjacentHTML("beforeend", renderSeoTags(getSeo(location)));
  }, [location]);

  return null;
}
