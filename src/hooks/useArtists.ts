import { useQuery } from "@tanstack/react-query";
import { supabase } from "@/integrations/supabase/client";

export type Artist = {
  id: string;
  artist_name: string;
  track_title: string;
  genres: string;
  image_url: string | null;
  is_active: boolean;
};

// Every artist on the station; the active one is the artist shown on /new-artist.
export const useArtists = () =>
  useQuery({
    queryKey: ["artists"],
    queryFn: async (): Promise<Artist[]> => {
      const { data, error } = await supabase
        .from("new_artists")
        .select("id, artist_name, track_title, genres, image_url, is_active")
        .order("is_active", { ascending: false })
        .order("created_at", { ascending: false })
        .order("id");
      if (error) throw error;
      return data ?? [];
    },
  });
