import { useEffect, useState } from 'react';

const initialConfig = {
  authEnabled: false,
  aiEnabled: false,
  paymentsEnabled: false,
  storageEnabled: false,
  galleryEnabled: false,
  supportEnabled: false,
  supportWhatsappUrl: '',
  lessonVideoBaseUrl: ''
};

export default function usePublicConfig() {
  const [config, setConfig] = useState(initialConfig);

  useEffect(() => {
    let active = true;
    fetch('/api/config')
      .then((response) => response.ok ? response.json() : Promise.reject(new Error('Config unavailable')))
      .then((data) => {
        if (active) setConfig({ ...initialConfig, ...data });
      })
      .catch(() => {});
    return () => {
      active = false;
    };
  }, []);

  return config;
}
