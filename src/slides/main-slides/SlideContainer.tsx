import {useContext, useEffect, useRef, useState} from "react";
import {controlContext} from "../../ControlContext.tsx";
import {useSpring, animated} from '@react-spring/web';

type TSlideContainerProps = {
    children: JSX.Element;
    width: number | string | null;
    slideNum: number;
}

type TMoveableProps = {
    children: JSX.Element;
    maxTranslate: number;
    slideNum: number;
}

export default function SlideContainer({ children, width, slideNum }: TSlideContainerProps) {
    const [maxTranslate, setMaxTranslate] = useState<number|null>(null)
    const {setTotalDuration} = useContext(controlContext)

    const slideRef = useRef<HTMLDivElement>(null)


    useEffect(() => {
        function setWidth() {
            if (slideRef.current) {
                setMaxTranslate(slideRef.current.offsetWidth - window.innerWidth)
                // console.log(width)
                // console.log(slideRef.current.offsetWidth)
                // console.log(window.innerWidth)
                // console.log(slideRef.current.offsetWidth / window.innerWidth)
                setTotalDuration((slideRef.current.offsetWidth / window.innerWidth) * 3000)
            }
        }
        setWidth();
        // setTransform(`translateX(-${maxTranslate}px)`);
        window.addEventListener('resize', setWidth);
        return () => window.removeEventListener('resize', setWidth);
    }, []);

    useEffect(()=>{
    },[maxTranslate]);

    return (
        <div
            ref={slideRef}
            style={{
                minWidth: width ? width : '100%',
            }}
            className='h-full flex flex-row justify-center'
        >
            {maxTranslate!=null && <Moveable children={children} maxTranslate={maxTranslate} slideNum={slideNum} />}
        </div>

    );
}

function Moveable({children, maxTranslate, slideNum}:TMoveableProps) {
    const {duration, movementState, transitionState, curSlide} = useContext(controlContext)

    const [transform, setTransform] = useState(`translateX(${0}px)`)
    const [paused, setPaused] = useState<boolean>(false)
    const [localDuration, setLocalDuration] = useState<number>(0)


    const translateAnimation = useSpring({
        transform: transform,
        config: { duration: transitionState != 'none' ? localDuration : duration},
        pause: paused,
        reset: false
    })

    useEffect(() => {
        if(movementState==='right') {
            setPaused(false)
            setTransform(`translateX(-${maxTranslate}px)`);
        } else if (movementState==='left') {
            setPaused(false)
            setTransform(`translateX(0px)`);
        } else {
            setPaused(true)
            // const curTranslate = getCurTranslate()
            // setTransform(`translateX(${curTranslate}px)`);
        }
    }, [movementState]);


    useEffect(() => {
        // on transition in from right
        if(transitionState==='prev' && curSlide === slideNum) {
            setPaused(false)
            setLocalDuration(0)
            setTransform(`translateX(${-maxTranslate}px)`)
        }

        // on transition out to right
        if (transitionState==='next' && curSlide != slideNum) {
            // for manual control buttons:
            // slide over completely, then transform out
            setPaused(false)
            setLocalDuration(500)
            setTransform(`translateX(-${maxTranslate}px)`);
        }

        // on transition out to left
        if (transitionState==='prev' && curSlide != slideNum) {
            setPaused(false)
            setLocalDuration(500)
            setTransform(`translateX(0px)`);
        }

    }, [transitionState])


    const moveableRef = useRef(null)
    return (
        <div className='w-full h-full absolute'>
        <animated.div
            ref={moveableRef}
            style={{
                height: '100%',
                ...(maxTranslate && maxTranslate > 0 ? translateAnimation : {})
            }}
        >
                {children}
        </animated.div>
        </div>
    )
}
