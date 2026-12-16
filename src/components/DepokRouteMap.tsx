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
  style?: React.CSSProperties;
}> = ({
  darkMode = false,
  startFrame = 15,
  drawDurationFrames = 240,
  style,
}) => {
  const containerRef = useRef<HTMLDivElement>(null);
  const mapRef = useRef<any>(null);
  const [mapReady, setMapReady] = useState(false);
  const [handle] = useState(() => delayRender('Memuat peta jalan Depok...'));

  const frame = useCurrentFrame();
  const { width, height } = useVideoConfig();

  const allCoords = useMemo(
    () => KORIDOR_2_STOPS.map((s) => [s.lng, s.lat] as [number, number]),
    []
  );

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
          center: [106.784, -6.395],
          zoom: 12.6,
          pitch: 28,
          bearing: -8,
          interactive: false,
          attributionControl: false,
        });

        mapRef.current = map;

        map.on('load', () => {
          map.addSource('transdepok-route', {
            type: 'geojson',
            data: {
              type: 'Feature',
              properties: {},
              geometry: { type: 'LineString', coordinates: [allCoords[0]] },
            },
          });

          map.addLayer({
            id: 'route-outline',
            type: 'line',
            source: 'transdepok-route',
            layout: { 'line-join': 'round', 'line-cap': 'round' },
            paint: {
              'line-color': '#0F294A',
              'line-width': 11,
              'line-opacity': 0.9,
            },
          });

          map.addLayer({
            id: 'route-main',
            type: 'line',
            source: 'transdepok-route',
            layout: { 'line-join': 'round', 'line-cap': 'round' },
            paint: {
              'line-color': '#FACC15',
              'line-width': 6,
            },
          });

          map.addSource('transdepok-stops', {
            type: 'geojson',
            data: { type: 'FeatureCollection', features: [] },
          });

          map.addLayer({
            id: 'stops-circle',
            type: 'circle',
            source: 'transdepok-stops',
            paint: {
              'circle-radius': ['case', ['get', 'isMajor'], 9, 5.5],
              'circle-color': ['case', ['get', 'isMajor'], '#FACC15', '#1D4ED8'],
              'circle-stroke-color': '#0F294A',
              'circle-stroke-width': 3,
            },
          });

          map.addLayer({
            id: 'stops-label',
            type: 'symbol',
            source: 'transdepok-stops',
            filter: ['==', ['get', 'isMajor'], true],
            layout: {
              'text-field': ['get', 'name'],
              'text-size': 15,
              'text-offset': [0, -1.3],
              'text-anchor': 'bottom',
              'text-font': ['Open Sans Bold', 'Arial Unicode MS Bold'],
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
  }, [allCoords, darkMode, handle]);

  useEffect(() => {
    const map = mapRef.current;
    if (!map || !mapReady) return;

    const progress = interpolate(
      frame,
      [startFrame, startFrame + drawDurationFrames],
      [0, 1],
      { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' }
    );

    const exactIndex = progress * (allCoords.length - 1);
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

    const routeSource = map.getSource('transdepok-route');
    if (routeSource) {
      routeSource.setData({
        type: 'Feature',
        properties: {},
        geometry: {
          type: 'LineString',
          coordinates: visibleCoords.length >= 2 ? visibleCoords : [allCoords[0], allCoords[0]],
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
          properties: { name: s.name, isMajor: Boolean(s.isMajor) },
          geometry: { type: 'Point', coordinates: [s.lng, s.lat] },
        })),
      });
    }

    const camLng = interpolate(progress, [0, 0.5, 1], [106.815, 106.765, 106.784]);
    const camLat = interpolate(progress, [0, 0.5, 1], [-6.394, -6.397, -6.395]);
    const camZoom = interpolate(progress, [0, 0.5, 1], [13.2, 13.0, 12.65]);

    map.jumpTo({
      center: [camLng, camLat],
      zoom: camZoom,
      pitch: 28,
      bearing: -8,
    });
  }, [allCoords, drawDurationFrames, frame, mapReady, startFrame]);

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

      <div
        style={{
          position: 'absolute',
          left: 18,
          bottom: 18,
          backgroundColor: '#0F294A',
          color: '#FFFFFF',
          padding: '10px 16px',
          borderRadius: 14,
          display: 'flex',
          alignItems: 'center',
          gap: 14,
          fontSize: 16,
          fontWeight: 800,
          boxShadow: '0 6px 16px rgba(0,0,0,0.25)',
        }}
      >
        <span style={{ display: 'inline-flex', alignItems: 'center', gap: 6 }}>
          <span style={{ width: 18, height: 5, backgroundColor: '#FACC15', borderRadius: 4 }} />
          Jalur Koridor 2
        </span>
        <span style={{ display: 'inline-flex', alignItems: 'center', gap: 6 }}>
          <span style={{ width: 12, height: 12, borderRadius: '50%', backgroundColor: '#FACC15', border: '2px solid #FFFFFF' }} />
          Halte Utama
        </span>
      </div>
    </div>
  );
};