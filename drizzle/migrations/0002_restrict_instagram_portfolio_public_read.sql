DROP POLICY "Publicações do portfólio são públicas para leitura" ON public.instagram_publications;

CREATE POLICY "Publicações do portfólio são públicas para leitura"
  ON public.instagram_publications
  FOR SELECT
  TO anon, authenticated
  USING (
    client_id IN ('zuurkenn', 'eduardo-instagram', 'asf', 'sitesveloz', 'udiprompts')
    AND kind IN ('post', 'reel')
    AND published_at IS NOT NULL
  );