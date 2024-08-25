import {FaCaretDown, FaCaretLeft, FaCaretRight, FaCaretUp} from "react-icons/fa6";
import {animated, useSpring, useSprings} from "@react-spring/web";
import {PropsWithChildren, useEffect, useState} from "react";
import {colorScheme} from "../../theme/colorScheme.js.ts";
import SlideContainer from "./SlideContainer.tsx";
import {CloudBackground} from "../BackgroundSlides.tsx";
import {TSlideNumProp} from "../SlidesCarousel.tsx";


function Key({children}: PropsWithChildren) {
    const [startAnimation, setStartAnimation] = useState(false);

    useEffect(() => {
        //MUST KEEP THIS: forces state update immediately after mount, which starts up animation
        const timer = setTimeout(() => setStartAnimation(true), 3000); // Delay the animation start
        return () => clearTimeout(timer);
    }, []);

    const pulse = useSpring({
        from: { scale: 1,},
        to: { scale: 1.1,},
        loop: { reverse: true },
        config: { duration: 500 },
        immediate: false,
    });

    return (
        <animated.div style={pulse}>
            <div className='rounded-md w-10 h-10 flex justify-center items-center m-1' style={{backgroundColor: colorScheme.textPrimary}}>
                {children}
            </div>
        </animated.div>
    )
}

function BlankSpacer() {
    return (
        <div className='w-10 h-10 m-1'></div>
    )
}

function WASD () {
    return(

    <div>

        <div className='flex flex-row justify-center items-center'>
            <BlankSpacer/>
            <Key>
                <h3 className='font-mono font-bold text-xl'
                    style={{color: colorScheme.backgroundDark}}>a</h3>
            </Key>
            <BlankSpacer/>
        </div>
        <div className='flex flex-row justify-center items-center'>
            <Key>
                <h3 className='font-mono font-bold text-xl'
                    style={{color: colorScheme.backgroundDark}}>w</h3>
            </Key>
            <Key>
                <h3 className='font-mono font-bold text-xl'
                    style={{color: colorScheme.backgroundDark}}>s</h3>
            </Key>
            <Key>
                <h3 className='font-mono font-bold text-xl'
                    style={{color: colorScheme.backgroundDark}}>d</h3>
            </Key>
        </div>
    </div>
)}

const Arrows = () => (
    <div>
        <div className='flex flex-row justify-center items-center'>
            <BlankSpacer/>
            <Key>
                <FaCaretUp style={{color: colorScheme.backgroundDark}}/>
            </Key>
            <BlankSpacer/>
        </div>
        <div className='flex flex-row justify-center items-center'>
            <Key>
                <FaCaretLeft style={{color: colorScheme.backgroundDark}}/>
            </Key>
            <Key>
                <FaCaretDown style={{color: colorScheme.backgroundDark}}/>
            </Key>
            <Key>
                <FaCaretRight style={{color: colorScheme.backgroundDark}}/>
            </Key>
        </div>
    </div>
)


export default function LandingSlide({slideNum}: TSlideNumProp) {
    const [width, setWidth] = useState<null | number>(100);

    useEffect(() => {
        setWidth(window.innerWidth)

        function onResize () {
            setWidth(window.innerWidth)
        }
        window.addEventListener('resize', onResize);

        return () => window.removeEventListener('resize', onResize);
    }, []);

    const components = [
        {
            jsx: (
                <h3 className='font-subheading text-2xl pb-4' style={{color: colorScheme.textPrimary,}}>
                    Hi, my name is
                </h3>),
            delay: 0
        },
        {
            jsx: <h1 className='font-header text-8xl' style={{color: colorScheme.textPrimary}}>Jessica Xu</h1>,
            delay: 500
        },
        {
            jsx: (
                <div className='flex flex-row justify-center items-center pt-20'>
                    <WASD/>
                    <h3 className='font-subheading text-2xl px-10 '
                        style={{color: colorScheme.textPrimary}}>or</h3>
                    <Arrows/>
                </div>
            ),
            delay: 2000
        }
    ]
    const slideIn = useSprings(
        components.length,
        components.map((component) => ({
            from: {transform: 'translateY(100%)', opacity: 0},
            to: {transform: 'translateX(0%)', opacity: 1},
            delay: component.delay,
            config: {tension: 70, friction: 26}
        }))
    )


    return (
        <SlideContainer width={width} slideNum={slideNum}>
            <>
                <div className='absolute w-full h-full'><CloudBackground width={width}/></div>
                <div>
                    {slideIn.map((animation, i) => (
                        <animated.div style={animation} key={i}>
                            {components[i].jsx}
                        </animated.div>
                    ))}
                </div>
            </>
        </SlideContainer>
    )
}