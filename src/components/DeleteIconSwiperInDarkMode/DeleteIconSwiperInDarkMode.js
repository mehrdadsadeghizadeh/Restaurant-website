import React, { useEffect } from 'react'
import GetAttribute from "../../components/GetAttribute/GetAttribute";


export default function DeleteIconSwiperInDarkMode() {
  const theme = GetAttribute();
  useEffect(() => {
    const SwiperIconPrev =
      document.body.getElementsByClassName("swiper-button-prev");
    const SwiperIconNext =
      document.body.getElementsByClassName("swiper-button-next");
    const SwiperIcons = [SwiperIconPrev, SwiperIconNext];
    
    if (theme == "dark") {
      SwiperIcons.forEach((icon) => {
        for (let i = 0; i < icon.length; i++) {
          icon[0].classList.remove("show-swiper-button-prev");
          icon[i].classList.add("remove-swiper-button-prev");
        }
      });
    } else {
      SwiperIcons.forEach((icon) => {
        for (let i = 0; i < icon.length; i++) {
          icon[0].classList.remove("remove-swiper-button-prev");
          icon[i].classList.add("show-swiper-button-prev");
        }
      });
    }
  });  
}
