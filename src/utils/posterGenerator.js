import QRCode from 'qrcode';
import { CLINIC_INFO } from '../data/clinicData';

export function getClinicPosterUrl() {
  if (typeof window === 'undefined') return 'https://aestheraclinic.in/?view=poster';
  return `${window.location.origin}/?view=poster`;
}

function loadImage(src) {
  return new Promise((resolve, reject) => {
    const img = new Image();
    img.crossOrigin = 'anonymous';
    img.onload = () => resolve(img);
    img.onerror = reject;
    img.src = src;
  });
}

/**
 * Generates and downloads a print-ready 1080x1520 luxury clinic poster PNG
 * containing the Aesthera logo, doctor info, services, rating, address, and QR code.
 */
export async function downloadClinicPoster() {
  const width = 1080;
  const height = 1520;
  const canvas = document.createElement('canvas');
  canvas.width = width;
  canvas.height = height;
  const ctx = canvas.getContext('2d');
  if (!ctx) return;

  // 1. Silk Ivory Poster Background
  ctx.fillStyle = '#faf6ef';
  ctx.fillRect(0, 0, width, height);

  // Outer & Inner Gold Hairline Frame
  ctx.strokeStyle = '#c59b4e';
  ctx.lineWidth = 3;
  ctx.strokeRect(36, 36, width - 72, height - 72);
  ctx.strokeStyle = 'rgba(197, 155, 78, 0.45)';
  ctx.lineWidth = 1.5;
  ctx.strokeRect(50, 50, width - 100, height - 100);

  // 2. Top Satin Bronze Header Band
  ctx.fillStyle = '#4e3b2e';
  ctx.fillRect(50, 50, width - 100, 340);

  // Logo
  try {
    const logo = await loadImage('/images/aesthera-logo.png');
    const logoSize = 165;
    ctx.drawImage(logo, (width - logoSize) / 2, 78, logoSize, logoSize);
  } catch {
    // Continue gracefully if logo fails to load
  }

  ctx.textAlign = 'center';
  ctx.fillStyle = '#fffdf9';
  ctx.font = '500 44px Georgia, serif';
  ctx.fillText('AESTHERA CLINIC', width / 2, 294);

  ctx.fillStyle = '#edd6a4';
  ctx.font = '600 18px sans-serif';
  ctx.fillText('WHERE SCIENCE MEETS BEAUTY  •  KHAMMAM', width / 2, 336);

  // 3. Google / Clinic Rating Pill
  ctx.fillStyle = '#efe5d8';
  ctx.fillRect(width / 2 - 210, 420, 420, 54);
  ctx.strokeStyle = '#c59b4e';
  ctx.lineWidth = 1.5;
  ctx.strokeRect(width / 2 - 210, 420, 420, 54);

  ctx.fillStyle = '#463529';
  ctx.font = '700 20px sans-serif';
  ctx.fillText('★ 5.0 GOOGLE & CLINIC RATING', width / 2, 454);

  // 4. Doctor Section
  ctx.fillStyle = '#9e7b3b';
  ctx.font = '700 17px sans-serif';
  ctx.fillText('FOUNDER & AESTHETIC PHYSICIAN', width / 2, 532);

  ctx.fillStyle = '#463529';
  ctx.font = '400 46px Georgia, serif';
  ctx.fillText(`${CLINIC_INFO.doctorName}, ${CLINIC_INFO.doctorCredentials}`, width / 2, 586);

  // Divider
  ctx.strokeStyle = 'rgba(158, 123, 59, 0.35)';
  ctx.beginPath();
  ctx.moveTo(140, 622);
  ctx.lineTo(width - 140, 622);
  ctx.stroke();

  // 5. Signature Services
  ctx.fillStyle = '#9e7b3b';
  ctx.font = '700 17px sans-serif';
  ctx.fillText('ADVANCED SKIN, LASER & HAIR SERVICES', width / 2, 668);

  const services = [
    'Clinical Acne & Scar Protocol  •  Melasma & Pigmentation',
    'Medical HydraFacial & Glow Ritual  •  Chemical Peels',
    'Laser Hair Reduction  •  Laser Tattoo Removal',
    'PRP & GFC Hair Restoration  •  Skin Boosters',
  ];
  ctx.fillStyle = '#463529';
  ctx.font = '500 24px sans-serif';
  services.forEach((line, idx) => {
    ctx.fillText(line, width / 2, 720 + idx * 46);
  });

  // 6. Highlighted Social Accounts & Hours Showcase (No Street Address)
  const boxX = 96;
  const boxY = 918;
  const boxW = width - 192;
  const boxH = 198;

  ctx.fillStyle = '#4e3b2e';
  ctx.fillRect(boxX, boxY, boxW, boxH);
  ctx.strokeStyle = '#c59b4e';
  ctx.lineWidth = 2.5;
  ctx.strokeRect(boxX, boxY, boxW, boxH);

  ctx.fillStyle = '#edd6a4';
  ctx.font = '700 17px sans-serif';
  ctx.fillText('FOLLOW & CONNECT WITH US', width / 2, boxY + 38);

  // Two attractive side-by-side gold-bordered social badges (Instagram & Threads)
  const cardW = 395;
  const cardH = 74;
  const gap = 28;
  const leftX = width / 2 - cardW - gap / 2;
  const rightX = width / 2 + gap / 2;
  const cardY = boxY + 58;

  const drawSocialBadge = (x, label, handle) => {
    ctx.fillStyle = '#faf6ef';
    ctx.fillRect(x, cardY, cardW, cardH);
    ctx.strokeStyle = '#d4af6a';
    ctx.lineWidth = 2;
    ctx.strokeRect(x, cardY, cardW, cardH);

    // Gold icon circle
    ctx.fillStyle = '#c59b4e';
    ctx.beginPath();
    ctx.arc(x + 40, cardY + cardH / 2, 19, 0, Math.PI * 2);
    ctx.fill();

    ctx.fillStyle = '#fffdf9';
    ctx.font = '700 18px sans-serif';
    ctx.textAlign = 'center';
    ctx.fillText(label === 'INSTAGRAM' ? 'IG' : '@', x + 40, cardY + cardH / 2 + 6);

    ctx.textAlign = 'left';
    ctx.fillStyle = '#9e7b3b';
    ctx.font = '700 12px sans-serif';
    ctx.fillText(label, x + 74, cardY + 28);

    ctx.fillStyle = '#463529';
    ctx.font = '700 19px sans-serif';
    ctx.fillText(handle, x + 74, cardY + 53);
  };

  drawSocialBadge(leftX, 'INSTAGRAM', CLINIC_INFO.instagramHandle);
  drawSocialBadge(rightX, 'THREADS', CLINIC_INFO.instagramHandle);

  ctx.textAlign = 'center';
  ctx.fillStyle = '#f5ede2';
  ctx.font = '600 17px sans-serif';
  ctx.fillText(`${CLINIC_INFO.hoursDisplay}   •   KHAMMAM`, width / 2, boxY + 172);

  // 7. Scannable QR Code at Bottom
  const posterUrl = getClinicPosterUrl();
  const qrDataUrl = await QRCode.toDataURL(posterUrl, {
    width: 240,
    margin: 2,
    color: { dark: '#463529', light: '#faf6ef' },
  });
  const qrImg = await loadImage(qrDataUrl);
  const qrSize = 230;
  const qrX = (width - qrSize) / 2;
  const qrY = 1142;

  ctx.strokeStyle = '#c59b4e';
  ctx.lineWidth = 2;
  ctx.strokeRect(qrX - 14, qrY - 14, qrSize + 28, qrSize + 28);
  ctx.drawImage(qrImg, qrX, qrY, qrSize, qrSize);

  ctx.fillStyle = '#463529';
  ctx.font = '700 17px sans-serif';
  ctx.fillText('SCAN FOR SERVICES, RATINGS & DIRECTIONS', width / 2, 1424);

  // Trigger download
  const link = document.createElement('a');
  link.download = 'Aesthera-Clinic-Khammam-Poster.png';
  link.href = canvas.toDataURL('image/png');
  link.click();
}
