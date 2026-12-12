import React from 'react';
import { Download } from 'lucide-react';
import { APK_URL, APK_FILE_NAME, useApkAvailable } from '../../pwa/apk';

export function DownloadApkButton({ className = '' }) {
  const available = useApkAvailable();
  if (!available) return null;

  return (
    <a
      href={APK_URL}
      download={APK_FILE_NAME}
      className={`inline-flex items-center justify-center gap-2 px-4 py-2 rounded-full bg-red-600 hover:bg-red-500 text-xs font-semibold text-white shadow-md shadow-red-600/30 transition-colors ${className}`}
    >
      <Download className="w-3.5 h-3.5" />
      Download Android App (APK)
    </a>
  );
}

export default DownloadApkButton;