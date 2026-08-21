import { useJsApiLoader } from "@react-google-maps/api";

export function useGoogleMaps() {
  return useJsApiLoader({
    id: "google-maps-script",
    googleMapsApiKey: process.env.NEXT_PUBLIC_GOOGLE_MAPS_API_KEY ?? "",
    libraries: ["places"],   // أو ["maps"] حسب الحاجة
    language: "en",
    region: "US",
  });
}
