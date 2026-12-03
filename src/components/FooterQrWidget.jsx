import { useEffect, useState } from 'react';
import QRCode from 'qrcode';
import { Download, ExternalLink } from 'lucide-react';
import { downloadClinicPoster, getClinicPosterUrl } from '../utils/posterGenerator';

export default function FooterQrWidget({ onOpenPoster }) {
  const [qrSrc, setQrSrc] = useState('');
  const [downloading, setDownloading] = useState(false);

  useEffect(() => {
    QRCode.toDataURL(getClinicPosterUrl(), {
      width: 160,
      margin: 1,
      color: { dark: '#463529', light: '#faf6ef' },
    }).then(setQrSrc);
  }, []);

  const handleDownload = async () => {
    setDownloading(true);
    try {
      await downloadClinicPoster();
    } finally {
      setDownloading(false);
    }
  };

  return (
    <div className="mt-5 flex flex-wrap items-center gap-3.5 rounded-xl border border-[#f5ede2]/25 bg-[#3d2d23]/65 p-3">
      {qrSrc && (
        <button
          type="button"
          onClick={onOpenPoster}
          title="Scan or click to open clinic poster"
          className="shrink-0 overflow-hidden rounded-lg border border-[#d4af6a]/70 bg-[#faf6ef] p-1 transition-transform hover:scale-105"
        >
          <img
            src={qrSrc}
            alt="Aesthera Clinic Poster QR Code"
            className="h-16 w-16 object-contain"
          />
        </button>
      )}
      <div className="flex flex-col items-start gap-2">
        <span className="text-[10px] font-bold tracking-[0.2em] uppercase text-[#edd6a4]">
          Scan Clinic Card
        </span>
        <div className="flex flex-wrap items-center gap-2">
          <button
            type="button"
            onClick={handleDownload}
            disabled={downloading}
            className="inline-flex items-center gap-1.5 rounded-full border border-[#edd6a4]/55 bg-[#f5ede2] px-3 py-1.5 text-[10px] font-bold tracking-[0.14em] uppercase text-[#463529] transition-colors hover:bg-[#edd6a4]"
          >
            <Download size={12} />
            {downloading ? 'Saving...' : 'Download Poster'}
          </button>
          <button
            type="button"
            onClick={onOpenPoster}
            className="inline-flex items-center gap-1 rounded-full border border-[#f5ede2]/35 px-2.5 py-1.5 text-[10px] font-semibold tracking-[0.12em] uppercase text-[#f5ede2] transition-colors hover:bg-[#f5ede2]/15"
          >
            <ExternalLink size={11} />
            View
          </button>
        </div>
      </div>
    </div>
  );
}
