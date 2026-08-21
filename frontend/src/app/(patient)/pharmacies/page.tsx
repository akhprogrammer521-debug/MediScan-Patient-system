"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import PharmaciesMap from "@/components/map/PharmaciesMap";
import { MOCK_PHARMACIES } from "@/data/mockPharmacies";
import type { Pharmacy } from "@/types/pharmacy";

export default function PharmaciesPage() {

  const [pharmacies] = useState<Pharmacy[]>(MOCK_PHARMACIES);

  const [userLocation, setUserLocation] = useState<{ lat: number; lng: number } | null>(null);

  /** 🧭 1) جلب موقع المريض */
  useEffect(() => {
    navigator.geolocation.getCurrentPosition(
      (pos) => {
        setUserLocation({
          lat: pos.coords.latitude,
          lng: pos.coords.longitude,
        });
      },
      () => {
        setUserLocation({ lat: 33.5138, lng: 36.2765 });
      }
    );
  }, []);

  return (
    <div
      dir="rtl"
      className="min-h-screen p-4 md:p-8 bg-slate-50 dark:bg-slate-900 space-y-6"
    >
      <h1 className="text-2xl font-bold text-slate-900 dark:text-white">
        الصيدليات القريبة
      </h1>

      <div className="w-full h-[400px] rounded-3xl overflow-hidden shadow border border-slate-200 dark:border-slate-700">
        {userLocation && (
          <PharmaciesMap pharmacies={pharmacies} userLocation={userLocation} />
        )}
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {pharmacies.map((ph) => (
          <Link
            href={`/pharmacies/${ph.id}`}
            key={ph.id}
            className="block p-4 rounded-2xl bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 shadow-sm hover:shadow-md transition"
          >
            <div className="flex justify-between items-center">
              <h3 className="text-slate-900 dark:text-white font-semibold">{ph.name}</h3>
              <span className="text-xs text-blue-600 dark:text-blue-400">
                {ph.distanceKm ?? "—"} كم
              </span>
            </div>
            <p className="text-xs text-slate-600 dark:text-slate-300 mt-1">
              {ph.address}
            </p>
          </Link>
        ))}
      </div>
    </div>
  );
}
