import LandingSlide from "./LandingSlide.tsx";
import SlidesCarousel, {TSlideProps} from "../SlidesCarousel.tsx";
import GallerySlide from "./GallerySlide.tsx";
import ProjectsSlide from "./ProjectsSlide.tsx";
import {easings, useSpring} from "@react-spring/web";

type TSlideContainerProps = {
    children: JSX.Element;
    width: number | string | null;
}

export function SlideContainer({ children, width }: TSlideContainerProps) {

    return (
        <div className='h-full flex flex-row justify-center pt-32 pb-64' style={{width: width ? width : '100%'}}>
            {children}
        </div>
    );
}

export default function MainSlides() {


const slides = [
    <ProjectsSlide />,
    <LandingSlide />,
    <GallerySlide />,
]

return (
    <SlidesCarousel slides={slides}/>
)
}