import { MenuItem } from "./MenuItem"

export const Restaurant = {
  id: String,
  name: String,
  description: String,
  rating: Number,
  deliveryTime: String,
  openingTime: String,
  closingTime: String,
  image: String,
  menu: MenuItem,
  address: String,
  isFavorite: Boolean,
}