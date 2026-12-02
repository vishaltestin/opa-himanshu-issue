export interface MenuItem {
  id: number;
  title: string;
  alias: string; // Used for route() or filtering
  path?: string;
  url?: string | null;
  imgdata?: string | undefined; // For course thumbnails
  file?: string | undefined; // For course thumbnails
  hint?: string | null; // For description text (e.g., "Tales From The Wild")
  type: string; // "student,teacher" etc.
  children: MenuItem[];
}

export interface MenuResponse {
  data: MenuItem[];
  status: number;
  latest_game_resource: any;
}