import React, { useEffect, useMemo, useRef, useState } from 'react';
import {
  continueRender,
  delayRender,
  interpolate,
  staticFile,
  useCurrentFrame,
  useVideoConfig,
} from 'remotion';
import { KORIDOR_2_STOPS } from '../data/koridor2Coords';

declare global {
  interface Window {
    maplibregl?: any;
  }
}

export const DepokRouteMap: React.FC<{
  darkMode?: boolean;
  startFrame?: number;
  drawDurationFrames?: number;
  badgeTitle?: string;
  style?: React.CSSProperties;
}> = ({
  darkMode = false,
  startFrame = 15,
  drawDurationFrames = 240,
  badgeTitle = 'KORIDOR 2 • TERMINAL DEPOK ⇄ HALTE GARDENS',
  style,
}) => {
  const containerRef = useRef<HTMLDivElement>(null);
  const mapRef = useRef<any>(null);
  const [mapReady, setMapReady] = useState(false);
  const [handle] = useState(() => delayRender('Memuat peta jalan Depok...'));

  const frame = useCurrentFrame();
  const { width, height } = useVideoConfig();

  const berangkatCoords = useMemo(
    () =>
      KORIDOR_2_STOPS.filter((s) => s.direction === 'berangkat').map(
        (s) => [s.lng, s.lat] as [number, number]
      ),
    []
  );

  const pulangCoords = useMemo(
    () =>
      KORIDOR_2_STOPS.filter((s) => s.direction === 'pulang').map(
        (s) => [s.lng, s.lat] as [number, number]
      ),
    []
  );

  const allCoords = useMemo(
    () => KORIDOR_2_STOPS.map((s) => [s.lng, s.lat] as [number, number]),
    []
  );

  const progress = interpolate(
    frame,
    [startFrame, startFrame + drawDurationFrames],
    [0, 1],
    { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' }
  );

  const exactIndex = progress * (KORIDOR_2_STOPS.length - 1);
  const activeIndex = Math.min(
    KORIDOR_2_STOPS.length - 1,
    Math.floor(exactIndex)
  );
  const currentStop = KORIDOR_2_STOPS[activeIndex];

  useEffect(() => {
    let cancelled = false;

    const ensureMapLibreLoaded = (): Promise<any> => {
      if (window.maplibregl) return Promise.resolve(window.maplibregl);

      return new Promise((resolve, reject) => {
        if (!document.getElementById('maplibre-css')) {
          const link = document.createElement('link');
          link.id = 'maplibre-css';
          link.rel = 'stylesheet';
          link.href = staticFile('maplibre-gl.css');
          document.head.appendChild(link);
        }

        const existingScript = document.getElementById('maplibre-js') as HTMLScriptElement | null;
        if (existingScript) {
          existingScript.addEventListener('load', () => resolve(window.maplibregl));
          return;
        }

        const script = document.createElement('script');
        script.id = 'maplibre-js';
        script.src = staticFile('maplibre-gl.js');
        script.onload = () => resolve(window.maplibregl);
        script.onerror = (e) => reject(e);
        document.head.appendChild(script);
      });
    };

    ensureMapLibreLoaded()
      .then((maplibregl) => {
        if (cancelled || !containerRef.current || mapRef.current) return;

        const styleUrl = darkMode
          ? 'https://basemaps.cartocdn.com/gl/dark-matter-gl-style/style.json'
          : 'https://basemaps.cartocdn.com/gl/voyager-gl-style/style.json';

        const map = new maplibregl.Map({
          container: containerRef.current,
          style: styleUrl,
          center: [106.794, -6.395],
          zoom: 12.35,
          pitch: 30,
          bearing: -8,
          interactive: false,
          attributionControl: false,
        });

        mapRef.current = map;

        map.on('load', () => {
          // Jalur Berangkat (Kuning Emas + Outline Navy)
          map.addSource('route-berangkat', {
            type: 'geojson',
            data: {
              type: 'Feature',
              properties: {},
              geometry: { type: 'LineString', coordinates: [berangkatCoords[0]] },
            },
          });

          map.addLayer({
            id: 'route-berangkat-outline',
            type: 'line',
            source: 'route-berangkat',
            layout: { 'line-join': 'round', 'line-cap': 'round' },
            paint: { 'line-color': '#0F294A', 'line-width': 11, 'line-opacity': 0.9 },
          });

          map.addLayer({
            id: 'route-berangkat-main',
            type: 'line',
            source: 'route-berangkat',
            layout: { 'line-join': 'round', 'line-cap': 'round' },
            paint: { 'line-color': '#FACC15', 'line-width': 6 },
          });

          // Jalur Pulang (Biru Langit + Outline Navy)
          map.addSource('route-pulang', {
            type: 'geojson',
            data: {
              type: 'Feature',
              properties: {},
              geometry: { type: 'LineString', coordinates: [] },
            },
          });

          map.addLayer({
            id: 'route-pulang-outline',
            type: 'line',
            source: 'route-pulang',
            layout: { 'line-join': 'round', 'line-cap': 'round' },
            paint: { 'line-color': '#0F294A', 'line-width': 10, 'line-opacity': 0.85 },
          });

          map.addLayer({
            id: 'route-pulang-main',
            type: 'line',
            source: 'route-pulang',
            layout: { 'line-join': 'round', 'line-cap': 'round' },
            paint: { 'line-color': '#38BDF8', 'line-width': 5 },
          });

          // Titik Halte
          map.addSource('transdepok-stops', {
            type: 'geojson',
            data: { type: 'FeatureCollection', features: [] },
          });

          map.addLayer({
            id: 'stops-circle',
            type: 'circle',
            source: 'transdepok-stops',
            paint: {
              'circle-radius': ['case', ['get', 'isMajor'], 9.5, 5.5],
              'circle-color': [
                'case',
                ['get', 'isMajor'],
                '#FACC15',
                ['==', ['get', 'direction'], 'berangkat'],
                '#1D4ED8',
                '#0284C7',
              ],
              'circle-stroke-color': '#0F294A',
              'circle-stroke-width': 3,
            },
          });

          // Label bersih: hanya arah berangkat + anti-tumpuk (allow-overlap: false)
          map.addLayer({
            id: 'stops-label',
            type: 'symbol',
            source: 'transdepok-stops',
            filter: [
              'all',
              ['==', ['get', 'isMajor'], true],
              ['==', ['get', 'direction'], 'berangkat'],
            ],
            layout: {
              'text-field': ['get', 'name'],
              'text-size': 14.5,
              'text-offset': [0, -1.3],
              'text-anchor': 'bottom',
              'text-font': ['Open Sans Bold', 'Arial Unicode MS Bold'],
              'text-allow-overlap': false,
              'text-ignore-placement': false,
              'symbol-avoid-edges': true,
            },
            paint: {
              'text-color': darkMode ? '#FFFFFF' : '#0F294A',
              'text-halo-color': darkMode ? '#0F294A' : '#FFFFFF',
              'text-halo-width': 2.5,
            },
          });

          map.once('idle', () => {
            if (!cancelled) {
              setMapReady(true);
              continueRender(handle);
            }
          });
        });
      })
      .catch(() => {
        continueRender(handle);
      });

    return () => {
      cancelled = true;
      if (mapRef.current) {
        mapRef.current.remove();
        mapRef.current = null;
      }
    };
  }, [berangkatCoords, darkMode, handle]);

  useEffect(() => {
    const map = mapRef.current;
    if (!map || !mapReady) return;

    const floorIdx = Math.floor(exactIndex);
    const frac = exactIndex - floorIdx;

    const visibleCoords = allCoords.slice(0, floorIdx + 1);
    if (floorIdx < allCoords.length - 1) {
      const [lng1, lat1] = allCoords[floorIdx];
      const [lng2, lat2] = allCoords[floorIdx + 1];
      visibleCoords.push([
        lng1 + (lng2 - lng1) * frac,
        lat1 + (lat2 - lat1) * frac,
      ]);
    }

    const berangkatLen = berangkatCoords.length;
    const visibleBerangkat = visibleCoords.slice(0, Math.min(visibleCoords.length, berangkatLen));
    const visiblePulang =
      visibleCoords.length > berangkatLen
        ? [berangkatCoords[berangkatLen - 1], ...visibleCoords.slice(berangkatLen)]
        : [];

    const bSource = map.getSource('route-berangkat');
    if (bSource) {
      bSource.setData({
        type: 'Feature',
        properties: {},
        geometry: {
          type: 'LineString',
          coordinates:
            visibleBerangkat.length >= 2
              ? visibleBerangkat
              : [berangkatCoords[0], berangkatCoords[0]],
        },
      });
    }

    const pSource = map.getSource('route-pulang');
    if (pSource) {
      pSource.setData({
        type: 'Feature',
        properties: {},
        geometry: {
          type: 'LineString',
          coordinates:
            visiblePulang.length >= 2
              ? visiblePulang
              : [pulangCoords[0], pulangCoords[0]],
        },
      });
    }

    const activeStops = KORIDOR_2_STOPS.slice(0, floorIdx + 1);
    const stopsSource = map.getSource('transdepok-stops');
    if (stopsSource) {
      stopsSource.setData({
        type: 'FeatureCollection',
        features: activeStops.map((s) => ({
          type: 'Feature',
          properties: {
            name: s.name,
            isMajor: Boolean(s.isMajor),
            direction: s.direction,
          },
          geometry: { type: 'Point', coordinates: [s.lng, s.lat] },
        })),
      });
    }

    // Kamera digeser sedikit ke timur (+0.01) & zoom diturunkan ke 12.35 agar tepi kanan tidak kepotong
    const camLng = interpolate(progress, [0, 0.45, 0.8, 1], [106.818, 106.764, 106.798, 106.794]);
    const camLat = interpolate(progress, [0, 0.45, 0.8, 1], [-6.394, -6.396, -6.396, -6.395]);
    const camZoom = interpolate(progress, [0, 0.5, 1], [13.0, 12.8, 12.35]);

    map.jumpTo({
      center: [camLng, camLat],
      zoom: camZoom,
      pitch: 30,
      bearing: -8,
    });
  }, [allCoords, berangkatCoords, exactIndex, mapReady, progress, pulangCoords]);

  const isBerangkat = currentStop.direction === 'berangkat';

  return (
    <div
      style={{
        position: 'relative',
        width: '100%',
        height: '100%',
        borderRadius: 28,
        overflow: 'hidden',
        border: '4px solid #0F294A',
        boxShadow: '0 12px 0 #0F294A',
        ...style,
      }}
    >
      <div
        ref={containerRef}
        style={{ width: width || '100%', height: height || '100%' }}
      />

      {/* HUD Kartu Halte Aktif + Patokan Nyata (Pojok Kiri Atas) */}
      <div
        style={{
          position: 'absolute',
          top: 18,
          left: 18,
          backgroundColor: 'rgba(15, 41, 74, 0.94)',
          color: '#FFFFFF',
          padding: '14px 20px',
          borderRadius: 18,
          border: '3px solid #FACC15',
          boxShadow: '0 8px 20px rgba(0,0,0,0.3)',
          minWidth: 360,
          maxWidth: 460,
        }}
      >
        <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 6 }}>
          <span
            style={{
              backgroundColor: isBerangkat ? '#FACC15' : '#38BDF8',
              color: '#0F294A',
              fontWeight: 900,
              fontSize: 13,
              padding: '3px 10px',
              borderRadius: 99,
              textTransform: 'uppercase',
            }}
          >
            {isBerangkat ? 'ARAH BERANGKAT' : 'ARAH PULANG'}
          </span>
          <span style={{ fontSize: 14, fontWeight: 700, color: '#CBD5E1' }}>
            Titik {currentStop.no} / {KORIDOR_2_STOPS.length}
          </span>
        </div>
        <div style={{ fontSize: 22, fontWeight: 900, lineHeight: 1.2 }}>
          {currentStop.name}
        </div>
        <div style={{ fontSize: 14, fontWeight: 600, color: '#FACC15', marginTop: 3 }}>
          {currentStop.road}
        </div>
        {currentStop.landmark && (
          <div
            style={{
              fontSize: 13,
              fontWeight: 500,
              color: '#E2E8F0',
              marginTop: 6,
              paddingTop: 6,
              borderTop: '1px solid rgba(255,255,255,0.2)',
              lineHeight: 1.35,
            }}
          >
            📍 Patokan: {currentStop.landmark}
          </div>
        )}
      </div>

      {/* Legenda Peta (Pojok Kiri Bawah) */}
      <div
        style={{
          position: 'absolute',
          left: 18,
          bottom: 18,
          backgroundColor: '#0F294A',
          color: '#FFFFFF',
          padding: '10px 18px',
          borderRadius: 14,
          display: 'flex',
          alignItems: 'center',
          gap: 18,
          fontSize: 15,
          fontWeight: 800,
          boxShadow: '0 6px 16px rgba(0,0,0,0.25)',
        }}
      >
        <span style={{ display: 'inline-flex', alignItems: 'center', gap: 7 }}>
          <span style={{ width: 20, height: 5, backgroundColor: '#FACC15', borderRadius: 4 }} />
          Berangkat (28 Titik)
        </span>
        <span style={{ display: 'inline-flex', alignItems: 'center', gap: 7 }}>
          <span style={{ width: 20, height: 5, backgroundColor: '#38BDF8', borderRadius: 4 }} />
          Pulang (27 Titik)
        </span>
        <span style={{ display: 'inline-flex', alignItems: 'center', gap: 7 }}>
          <span style={{ width: 12, height: 12, borderRadius: '50%', backgroundColor: '#FACC15', border: '2px solid #FFFFFF' }} />
          {badgeTitle}
        </span>
      </div>
    </div>
  );
};
