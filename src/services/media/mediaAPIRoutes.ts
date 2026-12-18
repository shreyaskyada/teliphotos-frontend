// Public r2.dev access is disabled on the thumbnail bucket (thumbnails of private photos
// must not be publicly readable), so previews go through the authenticated stream endpoint
export const getPhotoVideoThumbnailURL = (channelId: string, messageId: string) =>
  getPhotoStreamURL(channelId, messageId);

// Read in the browser only — the stream endpoint authenticates via the ?token= query param
const getAccessToken = (): string => {
  if (typeof document === "undefined") return "";

  return (
    document.cookie
      .split("; ")
      .find((row) => row.startsWith("telephotos_access_token="))
      ?.split("=")[1] ?? ""
  );
};

// Backend endpoint that serves a photo straight from Telegram. Unlike the signed R2
// thumbnail URLs it works when the thumbnail is missing or the signature has expired.
export const getPhotoStreamURL = (channelId: string, messageId: string) =>
  `${process.env.NEXT_PUBLIC_BASE_BACKEND_URL}/channels/stream/photos/${channelId}/${messageId}?token=${getAccessToken()}`;

// Full-resolution image for the media viewer (the photo stream URL serves a small thumbnail)
export const getFullPhotoURL = (channelId: string, messageId: string) =>
  `${getPhotoStreamURL(channelId, messageId)}&size=full`;

export const getVideoStreamURL =(channelId: string, messageId: string) =>
  `${process.env.NEXT_PUBLIC_BASE_BACKEND_URL}/videos/stream/${channelId}/${messageId}?token=${getAccessToken()}`;
