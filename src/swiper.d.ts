declare module "swiper/css" {
  const content: string;
  export default content;
}

declare module "swiper/css/navigation" {
  const content: string;
  export default content;
}

declare module "swiper/css/pagination" {
  const content: string;
  export default content;
}

declare module "swiper" {
  export interface SwiperOptions {
    autoplay?: any;
    navigation?: any;
    pagination?: any;
    slidesPerView?: number | "auto";
    centeredSlides?: boolean;
    spaceBetween?: number;
    [key: string]: any;
  }

  class SwiperCore {
    static use(modules: any[]): void;
  }

  export const Autoplay: any;
  export const Navigation: any;
  export const Pagination: any;
  export default SwiperCore;
}

declare module "swiper/react" {
  import * as React from "react";
  import type { SwiperOptions } from "swiper";

  export interface SwiperProps extends SwiperOptions {
    children?: React.ReactNode;
    className?: string;
  }

  export class Swiper extends React.Component<SwiperProps> {}
  export class SwiperSlide extends React.Component<{
    children?: React.ReactNode;
    className?: string;
  }> {}
}
