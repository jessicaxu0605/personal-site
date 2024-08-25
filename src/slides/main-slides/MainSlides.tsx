import LandingSlide from "./LandingSlide.tsx";
import SlidesCarousel from "../SlidesCarousel.tsx";
import GallerySlide from "./GallerySlide.tsx";
import ProjectsSlide from "./ProjectsSlide.tsx";

export default function MainSlides() {
    //
    // const slideFuncs = [
    //     ProjectsSlide,
    //     LandingSlide,
    //     GallerySlide,
    // ]

const slides =
    [
    <ProjectsSlide slideNum={0}/>,
    <LandingSlide slideNum={1}/>,
    <GallerySlide slideNum={2}/>,
]

return (
        <SlidesCarousel slides={slides}/>
    )
}