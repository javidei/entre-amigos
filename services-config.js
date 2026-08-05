/*
 * Configuración pública de integraciones de Entre Amigos.
 *
 * Este archivo solo debe contener URLs o identificadores públicos.
 * Nunca añadas aquí client_secret, tokens privados, contraseñas ni claves de servicio.
 * Las integraciones que necesiten secretos deberán pasar por Supabase Edge Functions
 * u otro backend cuando llegue el momento de activarlas.
 */
window.ENTRE_AMIGOS_INTEGRATIONS = Object.freeze({
  spotify: {
    label: "Spotify",
    publicUrl: "https://open.spotify.com/playlist/6tiV1aQ4l5EaRRAxXvlD01",
    embedUrl: "https://open.spotify.com/embed/playlist/6tiV1aQ4l5EaRRAxXvlD01",
    apiEnabled: false
  },
  youtube: {
    label: "YouTube",
    publicUrl: "",
    embedUrl: "",
    apiEnabled: false
  },
  pinterest: {
    label: "Pinterest",
    publicUrl: "",
    embedUrl: "",
    apiEnabled: false
  },
  maps: {
    label: "Google Maps",
    publicUrl: "",
    embedUrl: "",
    apiEnabled: false
  },
  calendar: {
    label: "Google Calendar",
    publicUrl: "",
    embedUrl: "",
    apiEnabled: false
  },
  discord: {
    label: "Discord",
    publicUrl: "",
    embedUrl: "",
    apiEnabled: false
  }
});
