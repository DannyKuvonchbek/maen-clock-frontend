import { Member } from "./member";
import { Product } from "./product";

/** REACT APP STATE **/
export interface AppRootState {
  homepage: HomePageState;
}

/** HOMEPAGE **/
export interface HomePageState {
  popularDishes: Product[];
  newDished: Product[];
  topUsers: Member[];
}

/** PRODUCTS PAGE **/
/** ORDERS PAGE **/
