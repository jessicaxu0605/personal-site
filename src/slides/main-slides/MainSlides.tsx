import LandingSlide from "./LandingSlide.tsx";
import SlidesCarousel from "../SlidesCarousel.tsx";
import GallerySlide from "./GallerySlide.tsx";
import ProjectsSlide from "./ProjectsSlide.tsx";
import TechnologiesSlide from "./TechnologiesSlide.tsx";
import AboutSlide from "./AboutSlide.tsx";

export default function MainSlides() {
    //
    // const slideFuncs = [
    //     ProjectsSlide,
    //     LandingSlide,
    //     GallerySlide,
    // ]

const slides = [
    LandingSlide,
    AboutSlide,
    ProjectsSlide,
    TechnologiesSlide,
    GallerySlide,
].map((Slide, index) => <Slide slideNum={index}/>);



return (
        <SlidesCarousel slides={slides}/>
    )
}