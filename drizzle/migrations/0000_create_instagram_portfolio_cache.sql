CREATE TABLE public.instagram_publications (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  client_id text NOT NULL,
  shortcode text NOT NULL,
  kind text NOT NULL CHECK (kind IN ('post', 'reel')),
  title text,
  image_url text NOT NULL,
  instagram_url text NOT NULL,
  published_at timestamptz,
  synced_at timestamptz NOT NULL DEFAULT now(),
  UNIQUE (client_id, shortcode)
);

GRANT SELECT ON public.instagram_publications TO anon, authenticated;
GRANT ALL ON public.instagram_publications TO service_role;
ALTER TABLE public.instagram_publications ENABLE ROW LEVEL SECURITY;
CREATE POLICY "Publicações do portfólio são públicas para leitura"
ON public.instagram_publications FOR SELECT TO anon, authenticated
USING (true);

CREATE INDEX instagram_publications_client_kind_date_idx
ON public.instagram_publications (client_id, kind, published_at DESC);

CREATE TABLE public.instagram_sync_status (
  client_id text PRIMARY KEY,
  last_attempt_at timestamptz,
  last_success_at timestamptz,
  publications_found integer NOT NULL DEFAULT 0,
  last_error text
);

GRANT SELECT ON public.instagram_sync_status TO authenticated;
GRANT ALL ON public.instagram_sync_status TO service_role;
ALTER TABLE public.instagram_sync_status ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Leitura pública das capas do portfólio"
ON storage.objects FOR SELECT TO anon, authenticated
USING (bucket_id = 'instagram-portfolio');