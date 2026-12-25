export type MediaItem = {
  id: string | number;
  kind: "photo" | "video";
  lowResUrl: string | undefined;
  messageId: string;
  width?: number;
  height?: number;
  durationSec?: number;
  fileName?: string;
  sizeBytes?: number | string;
  /** Upload time, Unix seconds */
  createdAt?: number;
  fileSize?: string;
};

export type MediaViewerProps = {
  items: MediaItem[];
  startIndex: number;
  channelId: string | number;
  isOpen: boolean;
  onClose: () => void;
  /** Total photos in the channel (items may only be the loaded part) */
  total?: number;
  /** Called whenever the viewer moves to another photo */
  onIndexChange?: (index: number) => void;
  /** Called when the viewer gets close to the last loaded photo, to load more */
  onNearEnd?: () => void;
};

export type Zoom = {
  scale: number;
  x: number;
  y: number;
};
