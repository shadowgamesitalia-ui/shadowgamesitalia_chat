// keys-esterne.js - SPAZI PER CHIAVI ESTERNE - NON CONDIVIDERE
// Firebase è già dentro firebase-config.js, non serve metterlo qui.
// Qui metti solo le chiavi esterne quando le avrai, per Live e Videochiamate.
// Se le lasci vuote, l'app usa camera/microfono locale e Firebase Storage.

const EXTERNAL_KEYS = {
  // ZegoCloud per Live e Videochiamate - metti qui quando li avrai
  ZEGOCLOUD_APP_ID: "", // es: 123456789
  ZEGOCLOUD_SERVER_SECRET: "", // es: "abc..."
  // Altro servizio WebRTC / streaming esterno - se usi un altro servizio
  WEBRTC_API_KEY: "",
  WEBRTC_API_URL: ""
};
window.EXTERNAL_KEYS = EXTERNAL_KEYS;
