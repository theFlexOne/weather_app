import { useEffect, useRef, useState } from "react";
import { googleApiLoader } from "../utils";

type Suggestion = {
  description: string;
  place_id: string;
};

export function useGooglePlacesAutocomplete() {
  const serviceRef = useRef<google.maps.places.AutocompleteService | null>(
    null
  );
  const [suggestions, setSuggestions] = useState<Suggestion[]>([]);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    googleApiLoader.importLibrary("places").then(() => {
      if (!serviceRef.current && window.google) {
        serviceRef.current =
          new window.google.maps.places.AutocompleteService();
      }
    });
  }, []);

  const fetchSuggestions = (input: string) => {
    if (!serviceRef.current || !input) {
      setSuggestions([]);
      return;
    }

    setLoading(true);
    serviceRef.current.getPlacePredictions(
      {
        input,
        types: ["address"],
        componentRestrictions: { country: "us" },
      },
      (results, status) => {
        setLoading(false);
        if (status === google.maps.places.PlacesServiceStatus.OK && results) {
          setSuggestions(
            results.map((r) => ({
              description: r.description,
              place_id: r.place_id,
            }))
          );
        } else {
          setSuggestions([]);
        }
      }
    );
  };

  return {
    suggestions,
    fetchSuggestions,
    loading,
  };
}
