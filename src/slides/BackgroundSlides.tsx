import cloud2 from "../assets/cloud2.svg";
import cloud1 from "../assets/cloud1.svg";
import cloud4 from "../assets/cloud4.svg";
import cloud5 from "../assets/cloud5.svg";
import SlidesCarousel, {TSlideProps} from "./SlidesCarousel.tsx";
import {useEffect, useState} from "react";

export function CloudBackground({width}:TSlideProps) {

    return(
        <>
            { width && width > 1350 &&
                <div
                    className='absolute overflow-visible'
                    style={{width: '85vh', left: "20vw", top: "12vh"}}
                >
                    <img src={cloud2}/>
                </div>}
            <div
                className='absolute overflow-visible'
                style={{width: '130vh', left: "-10vw", top: "5vh"}}
            >
                <img src={cloud1}/>
            </div>
            {width && width > 1200 &&
                <div
                    className='absolute overflow-visible'
                    style={{width: '110vh', right: "-12vw", top: "25vh"}}
                >
                    <img src={cloud4}/>
                </div>
            }
            <div
                className='absolute overflow-visible'
                style={{width: '90vh', right: width && width > 1200 ? "15vw" : "-20vw", top: "48vh"}}
            >
                <img src={cloud5}/>
            </div>
        </>
    )
}

export default function BackgroundSlides({width}: TSlideProps) {
    const slides = [
        <CloudBackground width={width}/>,
        <CloudBackground width={width}/>,
        <CloudBackground width={width}/>,
    ]

    return(
        <SlidesCarousel slides={slides}/>
    )
}