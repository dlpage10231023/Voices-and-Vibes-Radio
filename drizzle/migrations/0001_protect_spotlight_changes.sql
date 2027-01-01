ALTER TABLE public.artist_spotlight ENABLE ROW LEVEL SECURITY;
DROP POLICY "Anyone can insert spotlight" ON public.artist_spotlight;
DROP POLICY "Anyone can update spotlight" ON public.artist_spotlight;
DROP POLICY "Anyone can delete spotlight" ON public.artist_spotlight;
DROP POLICY "Anyone can read spotlight" ON public.artist_spotlight;
REVOKE INSERT, UPDATE, DELETE, TRUNCATE, REFERENCES, TRIGGER ON public.artist_spotlight FROM anon, authenticated;
GRANT SELECT ON public.artist_spotlight TO anon, authenticated;
GRANT ALL ON public.artist_spotlight TO service_role;
CREATE POLICY "Listeners can read published spotlight tracks"
ON public.artist_spotlight FOR SELECT TO anon, authenticated
USING (status IN ('live', 'archived'));