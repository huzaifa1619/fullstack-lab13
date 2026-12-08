import { useOnlineStatus } from '../hooks/useOnlineStatus.js';

export default function OfflineBanner() {
  const online = useOnlineStatus();

  if (online) return null;

  return <div className="offline-banner" role="alert">You are offline</div>;
}
