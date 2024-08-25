import {useContext, useEffect, useRef, useState} from "react";
import {controlContext} from "../../ControlContext.tsx";
import {useSpring, animated, easings} from '@react-spring/web';

type TSlideContainerProps = {
    from: 'left' | 'right'
    children: JSX.Element;
    width: number | string | null;
    slideNum: number;
}

type TMoveableProps = {
    from: 'left' | 'right'
    children: JSX.Element;
    maxTranslate: number;
    slideNum: number;
}

export default function SlideContainer({ children, width, slideNum, from }: TSlideContainerProps) {
    const [maxTranslate, setMaxTranslate] = useState<number|null>(null)

    const slideRef = useRef<HTMLDivElement>(null)




    useEffect(() => {
        function setWidth() {
            if (slideRef.current) {
                setMaxTranslate(slideRef.current.offsetWidth - window.innerWidth)
            }
        }
        setWidth();
        // setTransform(`translateX(-${maxTranslate}px)`);
        window.addEventListener('resize', setWidth);

        return () => window.removeEventListener('resize', setWidth);
    }, []);



    // useEffect(() => {
    //     if (!maxTranslate) return
    //     setTransform(`translateX(${- movementProgress * maxTranslate}px)`)
    // }, [maxTranslate, movementProgress]);





    // useEffect(() => {
    //     if (!slideWidthPx) return;
    //     if (transitioning) return
    //     setTranslateX((slideWidthPx - window.innerWidth) * movementProgress);
    // }, [slideWidthPx, movementProgress, transitioning]);



    // useEffect(() => {
    //     if(transitionState==='prev' && slideNum===curSlide){
    //         setTranslateX((slideWidthPx - window.innerWidth))
    //     }
    // },[slideWidthPx, transitionState])

    return (
        <div
            ref={slideRef}
            style={{
                width: width ? width : '100%',
                // transform: slideWidthPx && slideWidthPx > window.innerWidth ? `translateX(-${translateX}px)` : ''
            }}
            className='h-full flex flex-row justify-center pt-32 pb-64'>
            {maxTranslate && <Moveable children={children} maxTranslate={maxTranslate} slideNum={slideNum} from={from} />}
        </div>

    );
}

function Moveable({children, maxTranslate, slideNum, from}:TMoveableProps) {
    const {  duration, movementState, movementProgress, transitionState, transitioning, curSlide} = useContext(controlContext)

    const [toTransform, setToTransform] = useState(null)
    const [fromTransform, setFromTransform] = useState(null)
    const [transform, setTransform] = useState(`translateX(${0}px)`)

    function getCurTranslate() {
        if (!moveableRef.current) return '0'

        const transform = getComputedStyle(moveableRef.current).transform;
        const curTranslate = transform.match(/matrix\((.+)\)/)?.[1]?.split(', ')[4] as string;
        return curTranslate
    }

    const translateAnimation = useSpring({
        transform: transform,
        config: { duration: duration},
    })
    useEffect(() => {
        if(movementState==='right') {
            console.log(maxTranslate)
            console.log("here:", duration)
            setTransform(`translateX(-${maxTranslate}px)`);
        } else if (movementState==='left') {
            setTransform(`translateX(0px)`);
            console.log("here:", duration)
        } else {
            const curTranslate = getCurTranslate()
            console.log(curTranslate)

            setTransform(`translateX(${curTranslate}px)`);
            // setMovementProgress(parseFloat(curX) / maxX)
        }
    }, [movementState]);

    useEffect(() => {
        if (!maxTranslate) return

        if(transitionState==='next') {
            if(curSlide === slideNum) { //transition in from left
                setTransform(`translateX(${0}px)`)
            } else { //transition out to right
                setTransform(`translateX(${-maxTranslate}px)`)
            }
        } else if(transitionState==='prev') {
            if(curSlide=== slideNum) { //transition in from right
                setTransform(`translateX(${0}px)`)
                //needs work - must start in translated phase
            } else {//transition out to left
                //do nothing
            }

        }
    },[maxTranslate, transitionState])
    const moveableRef = useRef(null)
    return (
        <div className='w-full h-full absolute'>
        <animated.div ref={moveableRef} style={maxTranslate && maxTranslate > 0 ? translateAnimation : {}}>

                {children}
        </animated.div>
        </div>
    )
}