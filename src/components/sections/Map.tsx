import { useEffect, useRef } from 'react';
import mapboxgl from 'mapbox-gl';
import 'mapbox-gl/dist/mapbox-gl.css';
import { motion } from 'motion/react';
import { useInView } from 'react-intersection-observer';
import { MapPinIcon } from '@heroicons/react/24/solid';
import { siteConfig } from '../../data/content';
import styles from './Map.module.css';

export default function Map() {
  const mapContainer = useRef<HTMLDivElement>(null);
  const mapRef = useRef<mapboxgl.Map | null>(null);
  const hasToken = Boolean(siteConfig.mapboxToken);
  const { ref, inView } = useInView({ triggerOnce: true, threshold: 0.2 });

  useEffect(() => {
    if (!hasToken || !mapContainer.current || mapRef.current) return;

    mapboxgl.accessToken = siteConfig.mapboxToken;

    const map = new mapboxgl.Map({
      container: mapContainer.current,
      style: 'mapbox://styles/mapbox/dark-v11',
      center: [siteConfig.coordinates.lng, siteConfig.coordinates.lat],
      zoom: 13,
      attributionControl: false,
    });

    mapRef.current = map;
    map.addControl(new mapboxgl.NavigationControl(), 'top-right');
    map.addControl(new mapboxgl.AttributionControl({ compact: true }), 'bottom-right');

    new mapboxgl.Marker({ color: '#1B4965' })
      .setLngLat([siteConfig.coordinates.lng, siteConfig.coordinates.lat])
      .setPopup(
        new mapboxgl.Popup({ offset: 24 }).setHTML(
          `<strong>${siteConfig.fullName}</strong><br/>${siteConfig.location}`
        )
      )
      .addTo(map);

    return () => { map.remove(); mapRef.current = null; };
  }, [hasToken]);

  return (
    <section id="map" className={styles.section} ref={ref}>
      <div className={styles.inner}>
        <motion.div
          className={styles.header}
          initial={{ opacity: 0, y: 24 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.5, ease: 'easeOut' }}
        >
          <span className={styles.eyebrow}>Race Location</span>
          <h2 className={styles.heading}>Find Us</h2>
          <p className={styles.subheading}>Join us in {siteConfig.location} for an unforgettable run.</p>
        </motion.div>
      </div>

      <motion.div
        className={styles.mapWrapper}
        initial={{ opacity: 0, y: 32 }}
        animate={inView ? { opacity: 1, y: 0 } : {}}
        transition={{ duration: 0.6, delay: 0.15, ease: 'easeOut' }}
      >
        {hasToken ? (
          <div ref={mapContainer} className={styles.map} />
        ) : (
          <div className={styles.placeholder}>
            <MapPinIcon className={styles.pinIcon} />
            <p className={styles.placeholderTitle}>{siteConfig.location}</p>
            <p className={styles.placeholderNote}>
              Add <code>VITE_MAPBOX_TOKEN</code> to your <code>.env</code> to enable the interactive map.
            </p>
            <a
              href={`https://maps.google.com/?q=${encodeURIComponent(siteConfig.location)}`}
              target="_blank"
              rel="noopener noreferrer"
              className={styles.directionsLink}
            >
              Get Directions →
            </a>
          </div>
        )}
      </motion.div>
    </section>
  );
}
