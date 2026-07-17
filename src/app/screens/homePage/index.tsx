import React, { useEffect } from "react";
import Statistics from "./Statistics";
import PopularDishes from "./PopularDishes";
import NewDishes from "./NewDishes";
import Advertisement from "./Advertisement";
import ActiveUsers from "./ActiveUsers";
import Events from "./Events";
import "../../../css/home.css";

import { useDispatch, useSelector } from "react-redux";
import { Dispatch } from "@reduxjs/toolkit";
import { createSelector } from "reselect";
import { setPopularDishes } from "./slice";
import { retrievePopularDishes } from "./selector";
import { Product } from "../../../lib/types/product";

/** REDUX SLICE SELECTOR **/
const actionDispatch = (dispatch: Dispatch) => ({
  setPopularDishes: (data: Product[]) => dispatch(setPopularDishes(data)),
});
const popularDishesRetriever = createSelector(
  retrievePopularDishes,
  (popularDishes) => ({ popularDishes }),
);

export default function HomePage() {
  const { setPopularDishes } = actionDispatch(useDispatch());
  const { popularDishes } = useSelector(popularDishesRetriever);
  // Selector: Store => Data

  useEffect(() => {
    // Bacend server data request => Data
    const result = [
      {
        _id: "6a380bb146df9bb6b54d437c",
        productStatus: "PROCESS",
        productCollection: "DISH",
        productName: "Burger",
        productPrice: 8,
        productLeftCount: 10,
        productSize: "LARGE",
        productVolume: 1,
        productDesc: "This is good Burger",
        productImages: [
          "uploads/products/1c022810-4dd1-43f4-b617-d7b109d9864b.jpeg",
        ],
        productViews: 1,
        createdAt: "2026-06-21T16:05:05.645Z",
        updatedAt: "2026-07-08T10:20:40.177Z",
        __v: 0,
      },
      {
        _id: "6a3815315b01e754228b9d31",
        productStatus: "PROCESS",
        productCollection: "DISH",
        productName: "Kebab",
        productPrice: 11,
        productLeftCount: 98,
        productSize: "SMALL",
        productVolume: 1,
        productDesc: "This is delicous Kebab ",
        productImages: [
          "uploads/products/0bacabd6-8e00-4c70-857d-396d58d67638.jpeg",
        ],
        productViews: 1,
        createdAt: "2026-06-21T16:45:37.090Z",
        updatedAt: "2026-07-08T14:38:19.296Z",
        __v: 0,
      },
      {
        _id: "6a37a41d1999179b0ef5da72",
        productStatus: "PROCESS",
        productCollection: "DISH",
        productName: "Steak",
        productPrice: 15,
        productLeftCount: 100,
        productSize: "NORMAL",
        productVolume: 1,
        productDesc: "This is most  delicous Steak",
        productImages: [
          "uploads/products/f933866b-5755-424c-81c9-688f38386f14.jpeg",
          "uploads/products/d5850440-f658-42e5-b9b6-1cf97b434f88.jpeg",
          "uploads/products/0ba5d3f1-72ab-41fc-865e-1ebc253aa5c2.jpeg",
          "uploads/products/eaf87954-cb6d-4166-9901-2b518e1f0fbf.jpeg",
        ],
        productViews: 1,
        createdAt: "2026-06-21T08:43:09.649Z",
        updatedAt: "2026-07-08T10:12:57.921Z",
        __v: 0,
      },
    ];

    // Slice: Data => Store
    // @ts-ignore
    setPopularDishes(result);
  }, []);

  console.log("popularDishes::", popularDishes);

  return (
    <div className={"homepage"}>
      <Statistics />
      <PopularDishes />
      <NewDishes />
      <Advertisement />
      <ActiveUsers />
      <Events />
    </div>
  );
}
