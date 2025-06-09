import { useEffect, useState } from "react";
import { useImageParams } from ".";

// Pollinations API from the docs
const POLLINATIONS_MODELS_API = import.meta.env.VITE_IMAGE_MODAL_LIST_API;

export default function useImageModels() {
  const { setSelectedModel } = useImageParams();
  const [models, setModels] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchModal = async () => {
      try {
        setLoading(true);
        const response = await fetch(POLLINATIONS_MODELS_API);
        if (!response.ok) throw new Error("Failed to fetch models");
        const data = await response.json();
        console.log(data);
        setModels(data);
        setSelectedModel(data[0])
      } catch (err) {
        console.log(err);
        setError("Failed to fetch models.");
      } finally {
        setLoading(false);
      }
    };
    fetchModal();
  }, [setSelectedModel]);

  return { models, loading, error };
}
