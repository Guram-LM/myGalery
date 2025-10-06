// მომხმარებელი
export interface UserLinks {
  self: string;
  html: string;
  photos: string;
  likes: string;
  portfolio: string;
  following?: string;
  followers?: string;
}

export interface ProfileImage {
  small: string;
  medium: string;
  large: string;
}

export interface User {
  id: string;
  username: string;
  name: string;
  first_name?: string;
  last_name?: string;
  twitter_username?: string | null;
  portfolio_url?: string | null;
  bio?: string | null;
  location?: string | null;
  profile_image: ProfileImage;
  links: UserLinks;
}

// ფოტოს urls
export interface PhotoUrls {
  raw: string;
  full: string;
  regular: string;
  small: string;
  thumb: string;
  small_s3: string;
}

// ფოტოს links
export interface PhotoLinks {
  self: string;
  html: string;
  download: string;
  download_location: string;
}

// Exif მონაცემები
export interface Exif {
  make?: string;
  model?: string;
  name?: string;
  exposure_time?: string;
  aperture?: string;
  focal_length?: string;
  iso?: number;
}

// ლოკაცია
export interface LocationPosition {
  latitude?: number | null;
  longitude?: number | null;
}

export interface Location {
  name?: string | null;
  city?: string | null;
  country?: string | null;
  position?: LocationPosition;
}

// Sponsorship
export interface Sponsorship {
  sponsor: User;
  tagline?: string;
}


export interface GalleryType {
  id: string;
  slug?: string;
  alternative_slugs?: Record<string, string>;
  created_at: string;
  updated_at: string;
  promoted_at?: string | null;
  width: number;
  height: number;
  color: string | null;
  blur_hash: string;
  description: string | null;
  alt_description: string | null;
  urls: PhotoUrls;
  links: PhotoLinks;
  likes: number;
  liked_by_user: boolean;
  user: User;
  exif?: Exif;
  location?: Location;
  sponsorship?: Sponsorship | null;
  current_user_collections?: any[];
  topic_submissions?: Record<string, any>;
  asset_type?: string;
  views?: number;
  downloads?: number;
}
