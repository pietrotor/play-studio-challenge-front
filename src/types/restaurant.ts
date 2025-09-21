export interface IRestaurantCategory {
  alias: string;
  title: string;
}

export interface IRestaurantCoordinates {
  latitude: number;
  longitude: number;
}

export interface IRestaurantLocation {
  address1: string;
  address2?: string;
  address3?: string | null;
  city: string;
  zip_code: string;
  country: string;
  state: string;
  display_address: string[];
}

export interface IRestaurantBusinessHour {
  is_overnight: boolean;
  start: string;
  end: string;
  day: number;
}

export interface IRestaurantBusinessHours {
  open: IRestaurantBusinessHour[];
  hours_type: string;
  is_open_now: boolean;
}

export interface IRestaurantAttributes {
  business_temp_closed: boolean | null;
  menu_url: string | null;
  open24_hours: boolean | null;
  waitlist_reservation: boolean | null;
}

export interface IRestaurant {
  id: string;
  alias: string;
  name: string;
  image_url: string;
  is_closed: boolean;
  url: string;
  review_count: number;
  categories: IRestaurantCategory[];
  rating: number;
  coordinates: IRestaurantCoordinates;
  transactions: string[];
  price?: string;
  location: IRestaurantLocation;
  phone: string;
  display_phone: string;
  distance: number;
  business_hours?: IRestaurantBusinessHours[];
  attributes?: IRestaurantAttributes;
}

export interface IRestaurantRegion {
  center: IRestaurantCoordinates;
}

export interface IRestaurantSearchResponse {
  businesses: IRestaurant[];
  total: number;
  region: IRestaurantRegion;
}

export type TRestaurantResponseData = IRestaurantSearchResponse;