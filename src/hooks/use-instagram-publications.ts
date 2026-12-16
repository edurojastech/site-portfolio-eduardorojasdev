import { useEffect, useMemo, useState } from "react";
import { supabase } from "@/integrations/supabase/client";
import { instagramContentFor, socialClients, type InstagramPortfolioItem } from "@/data/social-media";
import { mergeInstagramPublications, type RemoteInstagramPublication } from "@/lib/instagram-publications";

export function useInstagramPublications() {
  const instagramClientIds = useMemo(
    () => socialClients.filter((client) => client.platform === "Instagram").map((client) => client.id),
    [],
  );
  const fallback = useMemo(
    () => Object.fromEntries(instagramClientIds.map((clientId) => [clientId, instagramContentFor(clientId)])),
    [instagramClientIds],
  );
  const [itemsByClient, setItemsByClient] = useState<Record<string, InstagramPortfolioItem[]>>(fallback);

  useEffect(() => {
    let active = true;

    async function loadPublications() {
      const { data, error } = await supabase
        .from("instagram_publications")
        .select("client_id, shortcode, kind, title, image_url, instagram_url, published_at")
        .in("client_id", instagramClientIds)
        .order("published_at", { ascending: false });

      if (error) {
        console.error("Não foi possível carregar as publicações sincronizadas; usando o acervo verificado.", error.message);
        return;
      }
      if (!active) return;

      const next = { ...fallback };
      for (const clientId of instagramClientIds) {
        const rows = (data as RemoteInstagramPublication[]).filter((item) => item.client_id === clientId);
        next[clientId] = mergeInstagramPublications(clientId, rows);
      }
      setItemsByClient(next);
    }

    void loadPublications();
    return () => { active = false; };
  }, [fallback, instagramClientIds]);

  return itemsByClient;
}
