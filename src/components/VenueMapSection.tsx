import React, { useEffect, useRef, useState } from 'react';
import {
  APIProvider,
  Map as GoogleMap,
  AdvancedMarker,
  Pin,
  InfoWindow,
  useMap,
  useMapsLibrary,
} from '@vis.gl/react-google-maps';
import { ExternalLink, MapPin, Navigation, Phone } from 'lucide-react';
import { PRIMARY_VENUE } from '../data/weddingData';
import { LanguageCode } from '../firebase';

interface ResolvedVenue {
  location: google.maps.LatLngLiteral;
  formattedAddress: string;
  displayName: string;
}

interface VenueMapSectionProps {
  lang: LanguageCode;
  hairlineClass: string;
  textPrimaryClass: string;
  textMutedClass: string;
  accentBgClass: string;
  accentTextClass: string;
  getDirectionsLabel: string;
}

const MAPS_API_KEY = import.meta.env.VITE_GOOGLE_MAPS_API_KEY as
  | string
  | undefined;

const FIXED_VENUE_QUERY =
  'RP Garden, Deepak Vihar Extn, Near Raghuvir Singh School, 40 feet Road, Mohan Garden, Uttam Nagar, New Delhi 110059';

const FixedVenueMapInner: React.FC<{
  resolvedVenue: ResolvedVenue | null;
  onResolved: (venue: ResolvedVenue) => void;
  onPlacesError: (msg: string) => void;
}> = ({ resolvedVenue, onResolved, onPlacesError }) => {
  const map = useMap();
  const placesLib = useMapsLibrary('places');
  const attemptedRef = useRef(false);
  const [infoOpen, setInfoOpen] = useState(true);
  const [markerEl, setMarkerEl] =
    useState<google.maps.marker.AdvancedMarkerElement | null>(null);

  useEffect(() => {
    if (!placesLib || attemptedRef.current) return;
    attemptedRef.current = true;
    let cancelled = false;

    const resolveFixedVenue = async () => {
      try {
        const response = await placesLib.Place.searchByText({
          textQuery: FIXED_VENUE_QUERY,
          fields: ['displayName', 'formattedAddress', 'location'],
          maxResultCount: 1,
        });
        if (cancelled) return;
        const place = response.places?.[0];
        if (place?.location) {
          onResolved({
            location: {
              lat: place.location.lat(),
              lng: place.location.lng(),
            },
            formattedAddress: place.formattedAddress || PRIMARY_VENUE.address,
            displayName: place.displayName || PRIMARY_VENUE.name,
          });
        } else {
          // Fallback text search on RP Garden Mohan Garden Uttam Nagar
          const fallbackRes = await placesLib.Place.searchByText({
            textQuery: PRIMARY_VENUE.searchQuery,
            fields: ['displayName', 'formattedAddress', 'location'],
            maxResultCount: 1,
          });
          if (cancelled) return;
          const fallbackPlace = fallbackRes.places?.[0];
          if (fallbackPlace?.location) {
            onResolved({
              location: {
                lat: fallbackPlace.location.lat(),
                lng: fallbackPlace.location.lng(),
              },
              formattedAddress:
                fallbackPlace.formattedAddress || PRIMARY_VENUE.address,
              displayName: fallbackPlace.displayName || PRIMARY_VENUE.name,
            });
          }
        }
      } catch (err: unknown) {
        if (cancelled) return;
        const msg = err instanceof Error ? err.message : String(err);
        if (
          msg.includes('RESOURCE_EXHAUSTED') ||
          msg.includes('OVER_QUERY_LIMIT') ||
          msg.includes('429')
        ) {
          window.dispatchEvent(new CustomEvent('gmp-quota-exceeded'));
        }
        onPlacesError(
          'Unable to load the live map pin right now. Please use the Get Directions button to open Google Maps.'
        );
      }
    };

    void resolveFixedVenue();

    return () => {
      cancelled = true;
    };
  }, [placesLib, onResolved, onPlacesError]);

  useEffect(() => {
    if (!map || !resolvedVenue) return;
    map.panTo(resolvedVenue.location);
    map.setZoom(16);
  }, [map, resolvedVenue]);

  if (!resolvedVenue) return null;

  return (
    <>
      <AdvancedMarker
        position={resolvedVenue.location}
        title={PRIMARY_VENUE.name}
        ref={setMarkerEl}
        onClick={() => setInfoOpen(true)}
      >
        <Pin
          background="#8F241E"
          borderColor="#FBF8F1"
          glyphColor="#FBF8F1"
          scale={1.25}
        />
      </AdvancedMarker>

      {infoOpen && markerEl && (
        <InfoWindow
          anchor={markerEl}
          onCloseClick={() => setInfoOpen(false)}
          maxWidth={270}
        >
          <div className="p-1 text-[#241C14] font-ui space-y-1.5">
            <div className="font-semibold text-sm">{PRIMARY_VENUE.name}</div>
            <div className="text-xs text-[#665642] leading-relaxed">
              {PRIMARY_VENUE.address}
            </div>
            <a
              href={PRIMARY_VENUE.mapsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1 text-xs font-medium text-[#8F241E] underline pt-1"
            >
              Open in Google Maps
              <ExternalLink className="w-3 h-3" />
            </a>
          </div>
        </InfoWindow>
      )}
    </>
  );
};

export const VenueMapSection: React.FC<VenueMapSectionProps> = ({
  lang,
  hairlineClass,
  textPrimaryClass,
  textMutedClass,
  accentBgClass,
  accentTextClass,
  getDirectionsLabel,
}) => {
  const [resolvedVenue, setResolvedVenue] = useState<ResolvedVenue | null>(null);
  const [placesError, setPlacesError] = useState<string | null>(null);

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-stretch">
      <div className="lg:col-span-5 flex flex-col justify-between gap-6 py-2">
        <div className="space-y-5">
          <div className="space-y-1.5">
            <div className={`text-xs font-ui tracking-wider uppercase ${accentTextClass}`}>
              Fixed Wedding Venue
            </div>
            <h3 className={`font-display text-3xl sm:text-4xl font-semibold ${textPrimaryClass}`}>
              {PRIMARY_VENUE.name}
            </h3>
          </div>

          <div className={`border-y ${hairlineClass} py-5 space-y-4 text-sm`}>
            <div className="flex items-start gap-3">
              <MapPin className={`w-4 h-4 mt-1 shrink-0 ${accentTextClass}`} />
              <div className={`leading-relaxed ${textPrimaryClass}`}>
                {PRIMARY_VENUE.address}
              </div>
            </div>

            <div className={`flex items-start gap-3 text-xs font-ui ${textMutedClass}`}>
              <Phone className={`w-4 h-4 mt-0.5 shrink-0 ${accentTextClass}`} />
              <div>
                <div>Concierge Desk: {PRIMARY_VENUE.conciergePhone}</div>
                <div>Hospitality Desk: {PRIMARY_VENUE.hospitalityDesk}</div>
              </div>
            </div>
          </div>

          <div className={`text-sm leading-relaxed ${textMutedClass}`}>
            Sunday, 31 January 2027 · Welcome of Baraat at 7:30 PM · Wedding
            Dinner 8:00 PM onwards.
          </div>
        </div>

        <div className="flex flex-wrap gap-3">
          <a
            href={PRIMARY_VENUE.mapsUrl}
            target="_blank"
            rel="noopener noreferrer"
            className={`inline-flex items-center justify-center gap-2 px-6 py-3 ${accentBgClass} text-white text-sm font-ui font-medium hover:opacity-90 transition-opacity whitespace-nowrap shrink-0`}
          >
            <Navigation className="w-4 h-4" />
            {getDirectionsLabel}
          </a>
        </div>
      </div>

      <div
        className={`lg:col-span-7 border ${hairlineClass} min-h-[380px] lg:min-h-[440px] relative overflow-hidden`}
      >
        {placesError && (
          <div className="bg-amber-50 border-b border-amber-200 text-amber-900 px-4 py-2 text-xs font-ui">
            {placesError}
          </div>
        )}
        {MAPS_API_KEY ? (
          <APIProvider apiKey={MAPS_API_KEY} language={lang} region="IN">
            <div className="w-full h-[400px] lg:h-full min-h-[400px]">
              <GoogleMap
                defaultCenter={
                  resolvedVenue?.location || { lat: 28.6219, lng: 77.0439 }
                }
                defaultZoom={15}
                mapId="DEMO_MAP_ID"
                gestureHandling="greedy"
                internalUsageAttributionIds={['gmp_mcp_codeassist_v1_aistudio']}
                className="w-full h-full"
              >
                <FixedVenueMapInner
                  resolvedVenue={resolvedVenue}
                  onResolved={setResolvedVenue}
                  onPlacesError={setPlacesError}
                />
              </GoogleMap>
            </div>
          </APIProvider>
        ) : (
          <div className="h-full min-h-[380px] flex flex-col items-center justify-center p-8 text-center space-y-4">
            <MapPin className={`w-8 h-8 ${accentTextClass}`} />
            <div className="space-y-1 max-w-md">
              <p className={`font-display text-xl font-semibold ${textPrimaryClass}`}>
                {PRIMARY_VENUE.name}
              </p>
              <p className={`text-sm ${textMutedClass}`}>{PRIMARY_VENUE.address}</p>
            </div>
            <a
              href={PRIMARY_VENUE.mapsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className={`inline-flex items-center gap-2 px-5 py-2.5 ${accentBgClass} text-white text-sm font-ui font-medium`}
            >
              <Navigation className="w-4 h-4" />
              {getDirectionsLabel}
            </a>
          </div>
        )}
      </div>
    </div>
  );
};
