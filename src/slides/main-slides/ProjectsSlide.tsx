import SlideContainer from "./SlideContainer.tsx";
import {colorScheme} from "../../theme/colorScheme.js.ts";
import {TSlideNumProp} from "../SlidesCarousel.tsx";



export default function ProjectsSlide({slideNum}:TSlideNumProp) {
    return(
        <SlideContainer width={'200vw'} slideNum={slideNum}>
            <div>
                <h3 className='font-subheading text-3xl font-bold' style={{color:colorScheme.textPrimary}}>Wattendance</h3>
                <h3 className='font-body' style={{color:colorScheme.textPrimary}}>Wattendance is web service designed to make classroom and lecture attendance completely hands-off and hassle-free. Wattendance utilizes AI facial recognition to identify and record students upon entrance into a lecture hall, recording and updating attendance records in real time. </h3>
            </div>
        </SlideContainer>
    )
}