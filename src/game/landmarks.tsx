import React from "react";

function CityLandmarkArtwork({ cityName }: { cityName: string }) {
  switch (cityName) {
    case "Bogor":
      return (
        <>
          <rect x="5" y="38" width="38" height="4" rx="2" fill="#b6dfc1" />
          <circle cx="13" cy="24" r="6" fill="#8cc49d" stroke="#537a60" strokeWidth="1.1" />
          <rect x="12" y="30" width="2" height="8" fill="#7a6049" />
          <circle cx="35" cy="25" r="5.5" fill="#9dd0ac" stroke="#537a60" strokeWidth="1.1" />
          <rect x="34" y="30.5" width="2" height="7.5" fill="#7a6049" />
          <rect x="17" y="25" width="14" height="13" rx="1" fill="#fffdf8" stroke="#6c757d" strokeWidth="1.2" />
          <path d="M18 25 Q24 16 30 25 Z" fill="#f5c66a" stroke="#8c6d32" strokeWidth="1.1" />
          <rect x="22" y="31" width="4" height="7" rx="2" fill="#a9cce9" />
        </>
      );

    case "Garut":
      return (
        <>
          <path d="M4 33 L15 16 L26 33 Z" fill="#a8d5b5" stroke="#537a60" strokeWidth="1.1" strokeLinejoin="round" />
          <path d="M18 33 L31 14 L44 33 Z" fill="#93c7a2" stroke="#537a60" strokeWidth="1.1" strokeLinejoin="round" />
          <path d="M4 33 Q14 31 24 33 Q34 35 44 33 L44 42 L4 42 Z" fill="#9bcbed" />
          <path d="M15 35 L29 35 L26.5 38 L17.5 38 Z" fill="#dfbe9a" stroke="#7a6049" strokeWidth="1" />
          <circle cx="11" cy="12" r="3.5" fill="#fde39c" />
        </>
      );

    case "Cirebon":
      return (
        <>
          <rect x="5" y="38" width="38" height="4" rx="1.5" fill="#d9e8dc" />
          <polygon points="10,38 14,15 20,15 20,38" fill="#e89b82" stroke="#8c4b39" strokeWidth="1.2" strokeLinejoin="round" />
          <polygon points="38,38 34,15 28,15 28,38" fill="#e89b82" stroke="#8c4b39" strokeWidth="1.2" strokeLinejoin="round" />
          <rect x="12" y="22" width="7" height="2.2" fill="#f6c4b0" />
          <rect x="29" y="22" width="7" height="2.2" fill="#f6c4b0" />
          <rect x="20" y="34" width="8" height="4" fill="#dfbe9a" stroke="#8c4b39" strokeWidth="1" />
        </>
      );

    case "Lampung":
      return (
        <>
          <path d="M4 37 Q14 34 24 37 Q34 40 44 37 L44 42 L4 42 Z" fill="#9bcbed" />
          <path d="M10 37 Q24 26 38 37 Z" fill="#a2cfa9" stroke="#537a60" strokeWidth="1.1" />
          <rect x="17" y="25" width="14" height="7" rx="1" fill="#fbf3e4" stroke="#8c6d32" strokeWidth="1.1" />
          <path d="M12 25 L16 14 L20 20 L24 10 L28 20 L32 14 L36 25 Z" fill="#f5c66a" stroke="#9e711f" strokeWidth="1.2" strokeLinejoin="round" />
          <circle cx="24" cy="21" r="1.8" fill="#ef8fae" />
        </>
      );

    case "Banda Aceh":
      return (
        <>
          <rect x="6" y="37" width="36" height="4" rx="1.5" fill="#d7e4ef" />
          <rect x="9" y="13" width="3" height="24" fill="#f9f7f4" stroke="#5a6b7c" strokeWidth="1.1" />
          <path d="M8.5 13 Q10.5 7 12.5 13 Z" fill="#4f6073" />
          <rect x="36" y="13" width="3" height="24" fill="#f9f7f4" stroke="#5a6b7c" strokeWidth="1.1" />
          <path d="M35.5 13 Q37.5 7 39.5 13 Z" fill="#4f6073" />
          <rect x="14" y="25" width="20" height="12" fill="#ffffff" stroke="#5a6b7c" strokeWidth="1.2" />
          <path d="M14 25 Q24 11 34 25 Z" fill="#4f6073" stroke="#394857" strokeWidth="1.2" />
          <line x1="24" y1="14" x2="24" y2="10" stroke="#c99b4a" strokeWidth="1.4" />
          <rect x="21.5" y="29" width="5" height="8" rx="2.5" fill="#a9cce9" />
        </>
      );

    case "Bukittinggi":
      return (
        <>
          <rect x="8" y="38" width="32" height="4" rx="1.5" fill="#d9e8dc" />
          <rect x="19" y="17" width="10" height="21" fill="#fffaf0" stroke="#6c6258" strokeWidth="1.2" />
          <path d="M12 14 Q18 17 24 11 Q30 17 36 14 L32 18 L16 18 Z" fill="#c96b6b" stroke="#7a3e3e" strokeWidth="1.2" strokeLinejoin="round" />
          <circle cx="24" cy="22.5" r="3" fill="#ffffff" stroke="#6c6258" strokeWidth="1" />
          <line x1="24" y1="22.5" x2="24" y2="20.7" stroke="#4a5a6a" strokeWidth="1" />
          <line x1="24" y1="22.5" x2="25.5" y2="22.5" stroke="#4a5a6a" strokeWidth="1" />
          <rect x="22" y="31" width="4" height="7" rx="1.5" fill="#c79e6b" />
        </>
      );

    case "Palembang":
      return (
        <>
          <rect x="4" y="35" width="40" height="7" rx="2" fill="#9bcbed" />
          <rect x="11" y="12" width="4.5" height="23" rx="1" fill="#ef8f97" stroke="#9e4d55" strokeWidth="1.1" />
          <rect x="32.5" y="12" width="4.5" height="23" rx="1" fill="#ef8f97" stroke="#9e4d55" strokeWidth="1.1" />
          <rect x="11" y="16" width="26" height="2.8" fill="#ef8f97" stroke="#9e4d55" strokeWidth="1" />
          <rect x="4" y="28" width="40" height="3.2" fill="#f4b3b8" stroke="#9e4d55" strokeWidth="1" />
          <line x1="15.5" y1="18" x2="21" y2="28" stroke="#9e4d55" strokeWidth="1" />
          <line x1="32.5" y1="18" x2="27" y2="28" stroke="#9e4d55" strokeWidth="1" />
        </>
      );

    case "Bandung":
      return (
        <>
          <rect x="5" y="38" width="38" height="4" rx="1.5" fill="#d3ebd6" />
          <rect x="9" y="26" width="30" height="12" rx="1" fill="#ffffff" stroke="#607385" strokeWidth="1.2" />
          <rect x="18" y="19" width="12" height="19" fill="#f7fafd" stroke="#607385" strokeWidth="1.2" />
          <polygon points="17,19 24,13 31,19" fill="#98c9b0" stroke="#4e7562" strokeWidth="1.1" strokeLinejoin="round" />
          <line x1="24" y1="5.5" x2="24" y2="13" stroke="#7a6049" strokeWidth="1.5" strokeLinecap="round" />
          <circle cx="24" cy="7.5" r="1.4" fill="#f5c66a" />
          <circle cx="24" cy="10.2" r="1.4" fill="#f5c66a" />
          <rect x="12" y="29" width="3" height="5" fill="#a9cce9" />
          <rect x="33" y="29" width="3" height="5" fill="#a9cce9" />
          <rect x="22" y="30" width="4" height="8" rx="2" fill="#a9cce9" />
        </>
      );

    case "Jakarta":
      return (
        <>
          <rect x="6" y="38" width="36" height="4" rx="1.5" fill="#cce3d4" />
          <rect x="12" y="33" width="24" height="5" rx="1" fill="#f2ece1" stroke="#6d7682" strokeWidth="1.2" />
          <polygon points="18,33 20,28 28,28 30,33" fill="#f8f5ef" stroke="#6d7682" strokeWidth="1.2" strokeLinejoin="round" />
          <polygon points="21.5,28 22.7,11 25.3,11 26.5,28" fill="#ffffff" stroke="#6d7682" strokeWidth="1.2" strokeLinejoin="round" />
          <rect x="20.5" y="10" width="7" height="2" rx="0.8" fill="#e6ecf2" stroke="#6d7682" strokeWidth="0.9" />
          <path d="M24 3.5 Q26.5 6.5 25.2 10 L22.8 10 Q21.5 6.5 24 3.5 Z" fill="#f5c66a" stroke="#b57d24" strokeWidth="1" />
        </>
      );

    case "Semarang":
      return (
        <>
          <rect x="5" y="38" width="38" height="4" rx="1.5" fill="#e4e8f2" />
          <rect x="9" y="21" width="30" height="17" fill="#fdf8f0" stroke="#75685c" strokeWidth="1.2" />
          <polygon points="9,21 12.5,11 16,21" fill="#e39d86" stroke="#75685c" strokeWidth="1.1" strokeLinejoin="round" />
          <polygon points="32,21 35.5,11 39,21" fill="#e39d86" stroke="#75685c" strokeWidth="1.1" strokeLinejoin="round" />
          <polygon points="16,21 24,16 32,21" fill="#e39d86" stroke="#75685c" strokeWidth="1.1" strokeLinejoin="round" />
          <rect x="12" y="28" width="3.5" height="10" rx="1.8" fill="#a9cce9" />
          <rect x="18" y="28" width="3.5" height="10" rx="1.8" fill="#a9cce9" />
          <rect x="26.5" y="28" width="3.5" height="10" rx="1.8" fill="#a9cce9" />
          <rect x="32.5" y="28" width="3.5" height="10" rx="1.8" fill="#a9cce9" />
        </>
      );

    case "Solo":
      return (
        <>
          <rect x="5" y="38" width="38" height="4" rx="1.5" fill="#dcebf7" />
          <rect x="11" y="26" width="26" height="12" fill="#e6f2fa" stroke="#53708a" strokeWidth="1.2" />
          <polygon points="7,26 17,19 31,19 41,26" fill="#9bc7e8" stroke="#53708a" strokeWidth="1.2" strokeLinejoin="round" />
          <polygon points="17,19 24,11 31,19" fill="#7eb4de" stroke="#53708a" strokeWidth="1.2" strokeLinejoin="round" />
          <rect x="22" y="30" width="4" height="8" fill="#f5c66a" stroke="#7d6448" strokeWidth="0.9" />
          <rect x="14" y="29" width="3" height="5" fill="#ffffff" />
          <rect x="31" y="29" width="3" height="5" fill="#ffffff" />
        </>
      );

    case "Yogyakarta":
      return (
        <>
          <rect x="6" y="38" width="36" height="4" rx="1.5" fill="#e8e2f0" />
          <rect x="15" y="32" width="18" height="6" rx="1" fill="#ffffff" stroke="#6c757d" strokeWidth="1.2" />
          <rect x="19" y="20" width="10" height="12" fill="#ffffff" stroke="#6c757d" strokeWidth="1.2" />
          <polygon points="20.5,20 22,12 26,12 27.5,20" fill="#f5c66a" stroke="#9e711f" strokeWidth="1.1" strokeLinejoin="round" />
          <polygon points="22.5,12 24,5.5 25.5,12" fill="#f5c66a" stroke="#9e711f" strokeWidth="1" />
          <rect x="21" y="24" width="6" height="1.8" fill="#f5c66a" />
        </>
      );

    case "Magelang":
      return (
        <>
          <rect x="5" y="38" width="38" height="4" rx="1.5" fill="#d9e8dc" />
          <rect x="8" y="32" width="32" height="6" rx="1" fill="#d6d8de" stroke="#636975" strokeWidth="1.1" />
          <rect x="12" y="26" width="24" height="6" rx="1" fill="#e0e2e8" stroke="#636975" strokeWidth="1.1" />
          <rect x="16" y="21" width="16" height="5" rx="1" fill="#e9ebf0" stroke="#636975" strokeWidth="1.1" />
          <path d="M20 21 Q24 11 28 21 Z" fill="#d6d8de" stroke="#636975" strokeWidth="1.2" />
          <line x1="24" y1="10" x2="24" y2="14.5" stroke="#636975" strokeWidth="1.5" strokeLinecap="round" />
          <path d="M13 26 Q15 22.5 17 26 Z" fill="#cfd2d9" stroke="#636975" strokeWidth="0.9" />
          <path d="M31 26 Q33 22.5 35 26 Z" fill="#cfd2d9" stroke="#636975" strokeWidth="0.9" />
        </>
      );

    case "Malang":
      return (
        <>
          <path d="M5 35 L15 20 L25 35 Z" fill="#a8d5b5" />
          <path d="M23 35 L33 19 L43 35 Z" fill="#95c8a5" />
          <rect x="4" y="35" width="40" height="7" rx="2" fill="#9bcbed" />
          <rect x="19" y="31" width="10" height="4" rx="1" fill="#f5e6d8" stroke="#7a6856" strokeWidth="1" />
          <polygon points="21.5,31 23,12 25,12 26.5,31" fill="#ffffff" stroke="#5c768d" strokeWidth="1.1" />
          <circle cx="24" cy="11" r="2.2" fill="#ef9cb6" stroke="#8c556a" strokeWidth="0.9" />
        </>
      );

    case "Surabaya":
      return (
        <>
          <rect x="4" y="35" width="40" height="7" rx="2" fill="#9bcbed" />
          <path d="M14 35 L16 12 L18 12 L20 35" fill="#ffffff" stroke="#5c768d" strokeWidth="1.1" strokeLinejoin="round" />
          <path d="M28 35 L30 12 L32 12 L34 35" fill="#ffffff" stroke="#5c768d" strokeWidth="1.1" strokeLinejoin="round" />
          <line x1="6" y1="28" x2="16" y2="15" stroke="#a9cce9" strokeWidth="1" />
          <line x1="24" y1="28" x2="18" y2="15" stroke="#a9cce9" strokeWidth="1" />
          <line x1="24" y1="28" x2="30" y2="15" stroke="#a9cce9" strokeWidth="1" />
          <line x1="42" y1="28" x2="32" y2="15" stroke="#a9cce9" strokeWidth="1" />
          <rect x="4" y="28" width="40" height="3" fill="#e6edf5" stroke="#5c768d" strokeWidth="1" />
        </>
      );

    case "Medan":
      return (
        <>
          <rect x="5" y="38" width="38" height="4" rx="1.5" fill="#f3dcb2" />
          <rect x="9" y="23" width="30" height="15" fill="#fde186" stroke="#947427" strokeWidth="1.2" />
          <path d="M18 23 Q24 12 30 23 Z" fill="#758494" stroke="#4f5b69" strokeWidth="1.2" />
          <path d="M10 23 Q13.5 16 17 23 Z" fill="#758494" stroke="#4f5b69" strokeWidth="1" />
          <path d="M31 23 Q34.5 16 38 23 Z" fill="#758494" stroke="#4f5b69" strokeWidth="1" />
          <rect x="21.5" y="29" width="5" height="9" rx="2.5" fill="#f5a87f" stroke="#947427" strokeWidth="1" />
          <rect x="13" y="28" width="3" height="5" fill="#ffffff" />
          <rect x="32" y="28" width="3" height="5" fill="#ffffff" />
        </>
      );

    case "Batam":
      return (
        <>
          <rect x="4" y="35" width="40" height="7" rx="2" fill="#9bcbed" />
          <polygon points="21,35 23,9 25,9 27,35" fill="#ef9199" stroke="#9e4d55" strokeWidth="1.1" strokeLinejoin="round" />
          <line x1="7" y1="28" x2="23" y2="12" stroke="#f5c66a" strokeWidth="1.2" />
          <line x1="13" y1="28" x2="23" y2="16" stroke="#f5c66a" strokeWidth="1.1" />
          <line x1="41" y1="28" x2="25" y2="12" stroke="#f5c66a" strokeWidth="1.2" />
          <line x1="35" y1="28" x2="25" y2="16" stroke="#f5c66a" strokeWidth="1.1" />
          <rect x="4" y="28" width="40" height="3" fill="#f2f6fa" stroke="#5c768d" strokeWidth="1" />
        </>
      );

    case "Pontianak":
      return (
        <>
          <rect x="6" y="38" width="36" height="4" rx="1.5" fill="#d9e8dc" />
          <rect x="14" y="33" width="20" height="5" rx="1" fill="#e9eef4" stroke="#5c768d" strokeWidth="1.1" />
          <rect x="18" y="16" width="2.5" height="17" fill="#dce4ec" stroke="#5c768d" strokeWidth="1" />
          <rect x="27.5" y="16" width="2.5" height="17" fill="#dce4ec" stroke="#5c768d" strokeWidth="1" />
          <circle cx="24" cy="14" r="5" fill="none" stroke="#c99b4a" strokeWidth="1.6" />
          <line x1="16" y1="14" x2="32" y2="14" stroke="#c99b4a" strokeWidth="1.5" strokeLinecap="round" />
          <polygon points="31,12 35,14 31,16" fill="#c99b4a" />
        </>
      );

    case "Banjarmasin":
      return (
        <>
          <rect x="4" y="33" width="40" height="9" rx="2" fill="#9bcbed" />
          <path d="M7 33 L21 33 L19 37 L9 37 Z" fill="#dfbe9a" stroke="#7a6049" strokeWidth="1" />
          <circle cx="14" cy="28" r="4" fill="#f5c66a" stroke="#9e711f" strokeWidth="1" />
          <path d="M25 34 L41 34 L38.5 38 L27.5 38 Z" fill="#ef9cb6" stroke="#8c4b62" strokeWidth="1" />
          <path d="M27 28 Q33 21 39 28 Z" fill="#98c9b0" stroke="#4e7562" strokeWidth="1" />
          <circle cx="13" cy="31.5" r="2" fill="#ef8f97" />
          <circle cx="17" cy="31.5" r="2" fill="#a2cfa9" />
        </>
      );

    case "Lombok":
      return (
        <>
          <circle cx="35" cy="13" r="4" fill="#fde39c" />
          <rect x="4" y="36" width="40" height="6" rx="2" fill="#9bcbed" />
          <polygon points="6,36 22,12 38,36" fill="#98c9b0" stroke="#4d7863" strokeWidth="1.3" strokeLinejoin="round" />
          <polygon points="17,20 22,12 27,20 24,18 22,20 20,18" fill="#dcebf8" />
          <ellipse cx="22" cy="30" rx="5.5" ry="2.2" fill="#89c4eb" />
        </>
      );

    case "Bali":
      return (
        <>
          <rect x="4" y="36" width="40" height="6" rx="2" fill="#a5d2ef" />
          <polygon points="10,36 16,14 19,14 19,36" fill="#dfbfa1" stroke="#7a604b" strokeWidth="1.1" strokeLinejoin="round" />
          <polygon points="38,36 32,14 29,14 29,36" fill="#dfbfa1" stroke="#7a604b" strokeWidth="1.1" strokeLinejoin="round" />
          <polygon points="19,36 24,25 29,36" fill="#9ccaa7" stroke="#557d5f" strokeWidth="1" />
          <polygon points="20,27 24,18 28,27" fill="#b4dbbd" stroke="#557d5f" strokeWidth="1" />
          <polygon points="21,19 24,11 27,19" fill="#cce9d2" stroke="#557d5f" strokeWidth="1" />
        </>
      );

    case "Makassar":
      return (
        <>
          <circle cx="35" cy="15" r="5" fill="#f7b29c" />
          <rect x="4" y="33" width="40" height="9" rx="2" fill="#9bcbed" />
          <path d="M12 33 L32 33 L28 37 L15 37 Z" fill="#c79e6b" stroke="#7a6049" strokeWidth="1.1" />
          <line x1="20" y1="15" x2="20" y2="33" stroke="#7a6049" strokeWidth="1.3" />
          <polygon points="20,16 20,30 30,30" fill="#ffffff" stroke="#5c768d" strokeWidth="1" strokeLinejoin="round" />
          <polygon points="19,19 19,29 12,29" fill="#fdf6ea" stroke="#5c768d" strokeWidth="1" strokeLinejoin="round" />
        </>
      );

    case "Toraja":
      return (
        <>
          <rect x="6" y="38" width="36" height="4" rx="1.5" fill="#d9e8dc" />
          <rect x="16" y="25" width="16" height="13" fill="#dfbe9a" stroke="#7a563b" strokeWidth="1.2" />
          <path d="M9 14 Q24 23 39 14 L34 25 L14 25 Z" fill="#8c5a44" stroke="#5c3828" strokeWidth="1.3" strokeLinejoin="round" />
          <line x1="24" y1="25" x2="24" y2="38" stroke="#c94b4b" strokeWidth="1.2" />
          <rect x="20" y="28" width="8" height="3" fill="#f5c66a" />
        </>
      );

    case "Manado":
      return (
        <>
          <path d="M22 25 L32 15 L42 25 Z" fill="#98c9b0" stroke="#4d7863" strokeWidth="1.1" strokeLinejoin="round" />
          <rect x="4" y="25" width="40" height="17" rx="2" fill="#89c4eb" />
          <path d="M9 40 Q12 31 15 40 Q18 33 21 40 Z" fill="#f5a8c0" />
          <path d="M29 40 Q32 32 35 40" fill="none" stroke="#fde39c" strokeWidth="2.4" strokeLinecap="round" />
          <ellipse cx="20" cy="31" rx="4" ry="2.2" fill="#f7b26b" />
          <polygon points="24,31 27,29 27,33" fill="#f7b26b" />
        </>
      );

    case "Labuan Bajo":
      return (
        <>
          <rect x="4" y="32" width="40" height="10" rx="2" fill="#8ccae8" />
          <path d="M6 32 Q14 14 24 27 Q32 16 42 32 Z" fill="#a6d49f" stroke="#537a50" strokeWidth="1.2" strokeLinejoin="round" />
          <path d="M18 35 L30 35 L28 38 L20 38 Z" fill="#ffffff" stroke="#5c768d" strokeWidth="1" />
          <polygon points="23,26 23,34 28,34" fill="#fde39c" stroke="#8c6d32" strokeWidth="0.9" />
          <circle cx="11" cy="12" r="3.5" fill="#fde39c" />
        </>
      );

    case "Raja Ampat":
      return (
        <>
          <rect x="4" y="32" width="40" height="10" rx="2" fill="#7fd1d8" />
          <path d="M7 32 Q10 19 15 21 Q18 25 18 32 Z" fill="#87c79a" stroke="#4b7859" strokeWidth="1.1" />
          <path d="M18 32 Q23 13 29 17 Q32 23 30 32 Z" fill="#9cd6ad" stroke="#4b7859" strokeWidth="1.2" />
          <path d="M31 32 Q35 20 40 22 Q42 27 41 32 Z" fill="#7ebd91" stroke="#4b7859" strokeWidth="1.1" />
          <circle cx="38" cy="11" r="3.2" fill="#fde39c" />
        </>
      );

    case "Stasiun Utara":
      return (
        <>
          <rect x="4" y="37" width="40" height="4" rx="1.5" fill="#cbd8e6" />
          <path d="M9 21 L24 12 L39 21 Z" fill="#8ea8c3" stroke="#53687e" strokeWidth="1.2" strokeLinejoin="round" />
          <rect x="11" y="21" width="26" height="16" rx="1.5" fill="#f3f7fb" stroke="#53687e" strokeWidth="1.2" />
          <rect x="16" y="24" width="16" height="10" rx="2.5" fill="#a9cce9" stroke="#53687e" strokeWidth="1.1" />
          <rect x="19" y="26.5" width="4" height="3.5" rx="0.8" fill="#ffffff" />
          <rect x="25" y="26.5" width="4" height="3.5" rx="0.8" fill="#ffffff" />
          <circle cx="19.5" cy="32" r="1.1" fill="#fde39c" />
          <circle cx="28.5" cy="32" r="1.1" fill="#fde39c" />
        </>
      );

    case "Stasiun Timur":
      return (
        <>
          <rect x="4" y="37" width="40" height="4" rx="1.5" fill="#cbd8e6" />
          <path d="M7 33 L15 20 Q18 17 24 17 L40 17 L40 33 Z" fill="#e8f2fc" stroke="#4f6d8c" strokeWidth="1.2" strokeLinejoin="round" />
          <path d="M12 25 L40 25 L40 28 L10 28 Z" fill="#8ec2e6" />
          <rect x="17" y="20" width="5" height="3.5" rx="1" fill="#ffffff" stroke="#4f6d8c" strokeWidth="0.9" />
          <rect x="25" y="20" width="5" height="3.5" rx="1" fill="#ffffff" stroke="#4f6d8c" strokeWidth="0.9" />
          <rect x="33" y="20" width="4.5" height="3.5" rx="1" fill="#ffffff" stroke="#4f6d8c" strokeWidth="0.9" />
          <circle cx="15" cy="35" r="2" fill="#5b7085" />
          <circle cx="26" cy="35" r="2" fill="#5b7085" />
          <circle cx="35" cy="35" r="2" fill="#5b7085" />
        </>
      );

    case "Bandara Selatan":
      return (
        <>
          <rect x="5" y="37" width="38" height="4" rx="1.5" fill="#d5e2ee" />
          <rect x="10" y="26" width="16" height="11" rx="1.5" fill="#eef5fc" stroke="#536d87" strokeWidth="1.2" />
          <rect x="30" y="17" width="5" height="20" fill="#dce9f5" stroke="#536d87" strokeWidth="1.1" />
          <polygon points="27,17 38,17 36,12 29,12" fill="#a9cce9" stroke="#53687e" strokeWidth="1.1" strokeLinejoin="round" />
          <path d="M8 16 L24 11 L21 15 L27 18 L24 20 L18 18 L13 21 L12 18 Z" fill="#f5a8c0" stroke="#9e4d68" strokeWidth="1" strokeLinejoin="round" />
          <rect x="13" y="29" width="4" height="4" fill="#a9cce9" />
          <rect x="19" y="29" width="4" height="4" fill="#a9cce9" />
        </>
      );

    case "Pelabuhan Barat":
      return (
        <>
          <path d="M4 36 Q14 33 24 36 Q34 39 44 36 L44 42 L4 42 Z" fill="#9bcbed" />
          <path d="M9 28 L37 28 L33 36 L13 36 Z" fill="#ffffff" stroke="#526f8a" strokeWidth="1.2" strokeLinejoin="round" />
          <rect x="14" y="22" width="17" height="6" rx="1" fill="#dcebf8" stroke="#526f8a" strokeWidth="1.1" />
          <rect x="18" y="16" width="4" height="6" fill="#ef9199" stroke="#8c444d" strokeWidth="1" />
          <rect x="24" y="18" width="4" height="4" fill="#f5c66a" stroke="#8a6c2d" strokeWidth="1" />
          <circle cx="18" cy="25" r="1.2" fill="#526f8a" />
          <circle cx="23" cy="25" r="1.2" fill="#526f8a" />
          <circle cx="28" cy="25" r="1.2" fill="#526f8a" />
        </>
      );

    case "Listrik Kota":
      return (
        <>
          <rect x="7" y="38" width="34" height="4" rx="1.5" fill="#d3ebd6" />
          <circle cx="24" cy="23" r="13" fill="#fef2cb" stroke="#d1a243" strokeWidth="1.3" />
          <polygon points="26,11 17,24 23.5,24 21.5,35 31,21.5 24.5,21.5" fill="#f5c66a" stroke="#9e711f" strokeWidth="1.2" strokeLinejoin="round" />
        </>
      );

    case "Air Bersih":
      return (
        <>
          <rect x="7" y="38" width="34" height="4" rx="1.5" fill="#cce6f4" />
          <path d="M24 8 Q34 21 34 28 A10 10 0 1 1 14 28 Q14 21 24 8 Z" fill="#9bcbed" stroke="#477aa3" strokeWidth="1.3" strokeLinejoin="round" />
          <path d="M19 29 Q20 33 24 34" fill="none" stroke="#ffffff" strokeWidth="1.8" strokeLinecap="round" />
          <circle cx="20" cy="24" r="1.6" fill="#ffffff" opacity="0.85" />
        </>
      );

    default: {
      let hash = 0;
      for (let i = 0; i < cityName.length; i++) {
        hash = (hash * 31 + cityName.charCodeAt(i)) >>> 0;
      }
      const fills = ["#dcebf8", "#f7d6e0", "#fdeacb", "#d6efdc", "#e5ddf3"];
      const fill = fills[hash % fills.length];
      return (
        <>
          <rect x="7" y="38" width="34" height="4" rx="1.5" fill="#d5e2ee" />
          <rect x="13" y="15" width="22" height="23" rx="2" fill={fill} stroke="#5c768d" strokeWidth="1.3" />
          <polygon points="12,15 24,7 36,15" fill="#a9cce9" stroke="#5c768d" strokeWidth="1.2" strokeLinejoin="round" />
          <rect x="17" y="19" width="4" height="4" fill="#ffffff" stroke="#5c768d" strokeWidth="0.8" />
          <rect x="27" y="19" width="4" height="4" fill="#ffffff" stroke="#5c768d" strokeWidth="0.8" />
          <rect x="21" y="29" width="6" height="9" rx="1" fill="#8fb3d4" />
        </>
      );
    }
  }
}

export const LandmarkIcon = React.memo(function LandmarkIcon({
  cityName,
  mode = "tile",
}: {
  cityName: string;
  mode?: "tile" | "deed";
}) {
  const isDeed = mode === "deed";
  return (
    <svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
      {isDeed && (
        <>
          <circle cx="24" cy="24" r="22" fill="#ffffff" opacity="0.65" />
          <circle cx="11" cy="11" r="2" fill="#ffffff" opacity="0.9" />
          <circle cx="37" cy="9" r="1.4" fill="#ffffff" opacity="0.85" />
        </>
      )}
      <CityLandmarkArtwork cityName={cityName} />
    </svg>
  );
});
