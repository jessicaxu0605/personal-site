import {useTransition, animated} from '@react-spring/web';
import {useContext, useEffect, useState} from "react";
import {controlContext} from "../ControlContext.tsx";


export type TWidthProp = {
    width: number | null;
}

export type TSlideNumProp = {
    slideNum: number;
}

type TSlideCarouselProps = {
    slides: JSX.Element[];
}


export default function SlidesCarousel({slides}: TSlideCarouselProps) {
    const {curSlide, direction, setNumSlides, transitionDurationMs} = useContext(controlContext)
    const [isInitialRender, setIsInitialRender] = useState(true);

    useEffect(() => {
        setNumSlides(slides.length)
    }, []);


    const nextSlideTransition = {
        from: isInitialRender ? {} : { transform: 'translateX(105%)', opacity: '0%' },
        leave: { transform: 'translateX(-105%)', opacity: '0%' },
        enter: { transform: 'translateX(0%)', opacity: '100%' },
        config: { duration: transitionDurationMs },
    }

    const prevSlideTransition = {
        from: isInitialRender ? {} : { transform: 'translateX(-105%)', opacity: '0%' },
        leave: { transform: 'translateX(105%)', opacity: '0%' },
        enter: { transform: 'translateX(0%)', opacity: '100%' },
        config: { duration: transitionDurationMs },
    }

    const transitions = useTransition(curSlide, (direction === "next") ?  nextSlideTransition : prevSlideTransition);

    useEffect(() => {
        setIsInitialRender(false);
    }, [])

    return (
        <div className="w-full h-full absolute">
            {transitions((springs, i)=> (
                <animated.div style={{...springs, width: '100%', height: '100%', position: 'absolute'}}>
                    {slides[i]}
                </animated.div>
            ))}
        </div>
    )
}




// dorsa, atomic age, limelight, italiana
