// import {animated} from "@react-spring/web";
import SlideContainer from "./SlideContainer.tsx";
import PhotoFrame from "../../theme/PhotoFrame.tsx";
import seagullArt from '../../assets/seagullArt.png';
import boatArt from '../../assets/boatArt.png';
import {TSlideNumProp} from "../SlidesCarousel.tsx";


export default function GallerySlide({slideNum}: TSlideNumProp) {
    return(
        <SlideContainer slideNum={slideNum}>
            <>
            <div className='absolute' style={{top: '38vh', left: '2vw'}}>
                <PhotoFrame src={boatArt} alt={'digital painting of a boat on a sunny day'} height={'50vh'} width={'50vh'}/>
            </div>
            <div className='absolute' style={{top: "3vh", left: '15vw'}}>
                <PhotoFrame src={seagullArt} alt={'digital painting of seagulls flying over a blue cabin'}
                            height={'50vh'} width={'50vh'}/>
            </div>

                {/*{slideIn.map((animation, i) => (*/}
                {/*        <animated.div style={animation} key={i}>*/}
                {/*            {components[i].jsx}*/}
                {/*        </animated.div>*/}
                {/*    ))}*/}
            </>
        </SlideContainer>
)
}