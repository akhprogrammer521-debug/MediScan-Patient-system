"use client";

import { useEffect, useMemo, useState } from "react";
import { useParams, useRouter } from "next/navigation";
import { GoogleMap, Marker, InfoWindow, useJsApiLoader } from "@react-google-maps/api";
import { MapPin, ChevronLeft, Clock } from "lucide-react";
import Button from "@/components/ui/button";

interface Pharmacy {
  id: string;
  name: string;
  lat: number;
  lng: number;
  distanceKm: number;
  eta: string;
  price: string;
  inStock: boolean;
}

const MOCK_PHARMACIES: Pharmacy[] = [
  {
    id: "pharmacy-1",
    name: "صيدلية الشفاء",
    lat: 33.5138,
    lng: 36.2765,
    distanceKm: 0.8,
    eta: "20-30 دقيقة",
    price: "15.00 ريال",
    inStock: true,
  },
  {
    id: "pharmacy-2",
    name: "صيدلية المدينة",
    lat: 33.5122,
    lng: 36.2801,
    distanceKm: 1.5,
    eta: "30-45 دقيقة",
    price: "14.50 ريال",
    inStock: true,
  },
  {
    id: "pharmacy-3",
    name: "صيدلية الهدى",
    lat: 33.5165,
    lng: 36.2782,
    distanceKm: 3.2,
    eta: "45-60 دقيقة",
    price: "13.80 ريال",
    inStock: false,
  },
];

export default function MapViewPage() {
  const router = useRouter();
  const params = useParams();

  const drugId = params?.drugId as string;
  const pharmacyId = params?.pharmacyId as string;

  const [userLocation, setUserLocation] = useState<{ lat: number; lng: number } | null>(null);

  const pharmacy = useMemo(
    () => MOCK_PHARMACIES.find((p) => p.id === pharmacyId) ?? null,
    [pharmacyId]
  );

  /** احضار موقع المريض */
  useEffect(() => {
    navigator.geolocation.getCurrentPosition(
      (pos) =>
        setUserLocation({
          lat: pos.coords.latitude,
          lng: pos.coords.longitude,
        }),
      () =>
        setUserLocation({
          lat: 33.5138,
          lng: 36.2765,
        })
    );
  }, []);

  /** تحميل خريطة غوغل */
  const { isLoaded } = useJsApiLoader({
id: "google-maps-script",
  googleMapsApiKey: process.env.NEXT_PUBLIC_GOOGLE_MAPS_API_KEY ?? "",
  libraries: ["places"],
  language: "en",
  region: "US",    
  });

  if (!pharmacy) {
    return (
      <div className="min-h-screen flex items-center justify-center text-rose-600 text-sm">
        لم يتم العثور على الصيدلية المطلوبة.
      </div>
    );
  }

  return (
    <div dir="rtl" className="min-h-screen bg-slate-50 dark:bg-slate-900 p-4 space-y-4">
      {/* Header */}
      <header className="flex items-center gap-2">
        <button
              type="button"
              onClick={() => router.back()}
              className="h-9 w-9 rounded-full bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 flex items-center justify-center hover:bg-slate-100 dark:hover:bg-slate-800"
              title="رجوع"
            >
              <ChevronLeft size={18} />
            </button>

        <h1 className="text-lg font-bold text-slate-900 dark:text-slate-50">موقع الصيدلية على الخريطة</h1>
      </header>

      {/* الخريطة */}
      <div className="w-full h-[420px] rounded-3xl overflow-hidden border border-slate-200 dark:border-slate-700 shadow">
        {isLoaded && userLocation ? (
          <GoogleMap
            center={pharmacy}
            zoom={15}
            mapContainerStyle={{ width: "100%", height: "100%" }}
            options={{
              disableDefaultUI: true,
              zoomControl: true,
            }}
          >
            {/* موقع المريض */}
            <Marker
              position={userLocation}
              icon={{
                path: google.maps.SymbolPath.CIRCLE,
                scale: 7,
                fillColor: "#2563eb",
                fillOpacity: 1,
                strokeColor: "#ffffff",
                strokeWeight: 2,
              }}
            />

            {/* موقع الصيدلية */}
            <Marker
              position={{ lat: pharmacy.lat, lng: pharmacy.lng }}
              icon={{
                url: "https://maps.gstatic.com/mapfiles/ms2/micons/pharmacy.png",
              }}
            />

            <InfoWindow position={{ lat: pharmacy.lat, lng: pharmacy.lng }}>
              <div className="text-sm">
                <p className="font-semibold">{pharmacy.name}</p>
                <p className="text-xs mt-1 text-slate-600 dark:text-slate-300">
                  {pharmacy.price} – {pharmacy.eta}
                </p>
              </div>
            </InfoWindow>
          </GoogleMap>
        ) : (
          <div className="flex items-center justify-center h-full text-sm text-slate-500">
            جارٍ تحميل الخريطة…
          </div>
        )}
      </div>

      {/* معلومات الصيدلية + تأكيد الطلب */}
      <section className="rounded-3xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 p-4 space-y-2">
        <h2 className="text-sm font-bold text-slate-900 dark:text-white">{pharmacy.name}</h2>

        <p className="text-xs text-slate-600 dark:text-slate-300 flex items-center gap-1">
          <MapPin size={14} /> على بعد {pharmacy.distanceKm} كم
        </p>

        <p className="text-xs text-slate-600 dark:text-slate-300 flex items-center gap-1">
          <Clock size={14} /> {pharmacy.eta}
        </p>

        <Button
          className="w-full mt-3 py-2 text-sm"
          onClick={() =>
            router.push(`/orders/new/confirm?drug=${drugId}&pharmacy=${pharmacy.id}`)
          }
        >
          تأكيد طلب هذا الدواء من هذه الصيدلية
        </Button>
      </section>
    </div>
  );
}
