import {FaCaretDown, FaCaretLeft, FaCaretRight, FaCaretUp} from "react-icons/fa6";
import {animated, useSpring, useSprings} from "@react-spring/web";
import {PropsWithChildren, useContext, useEffect, useState} from "react";
import {colorScheme} from "../../theme/colorScheme.js.ts";
import SlideContainer from "./SlideContainer.tsx";
import {TSlideNumProp} from "../SlidesCarousel.tsx";
import cloud2 from "../../assets/cloud2.svg";
import cloud1 from "../../assets/cloud1.svg";
import cloud4 from "../../assets/cloud4.svg";
import cloud5 from "../../assets/cloud5.svg";
import {controlContext} from "../../ControlContext.tsx";


function Key({children}: PropsWithChildren) {
    const [, setStartAnimation] = useState(false);

    useEffect(() => {
        //MUST KEEP THIS: forces state update immediately after mount, which starts up animation
        const timer = setTimeout(() => setStartAnimation(true), 3000); // Delay the animation start
        return () => clearTimeout(timer);
    }, []);

    const pulse = useSpring({
        from: {scale: 1,},
        to: {scale: 1.1,},
        loop: {reverse: true},
        config: {duration: 500},
        immediate: false,
    });

    return (
        <animated.div style={pulse}>
            <div className='rounded-md w-10 h-10 flex justify-center items-center m-1'
                 style={{backgroundColor: colorScheme.textPrimary}}>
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

function WASD() {
    return (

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
    )
}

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
    const {transitionState, movementState} = useContext(controlContext)

    useEffect(() => {
        setWidth(window.innerWidth)

        function onResize() {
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
                </h3>
            ),
            delay: 1000
        },
        {
            jsx: <h1 className='font-header text-8xl' style={{color: colorScheme.textPrimary}}>Jessica Xu</h1>,
            delay: 1500
        },
        {
            jsx: (
                <div className='flex flex-row justify-center items-center pt-4'>
                    <a className={` m-2 px-2 p-1 hover:font-bold hover:text-textPrimary font-mono text-sm text-textPrimary p-0 mt-1 mb-4 bg-white rounded-none ${transitionState === 'none' && movementState==='none' ? "drop-shadow-lg" : ""}`}
                       href='Resume.pdf?v=20260713'>
                        Resume
                    </a>
                    <a className={`m-2 px-2 p-1 hover:font-bold hover:text-textPrimary font-mono text-sm text-textPrimary p-0 mt-1 mb-4 bg-white rounded-none ${transitionState === 'none' && movementState==='none' ? "drop-shadow-lg" : ""}`}
                        href='https://www.linkedin.com/in/jessica-xu0605'>
                        Linkedin
                    </a>
                    <a className={`m-2 px-2 p-1 hover:font-bold hover:text-textPrimary font-mono text-sm text-textPrimary p-0 mt-1 mb-4 bg-white rounded-none ${transitionState === 'none' && movementState==='none' ? "drop-shadow-lg" : ""}`}
                        href='https://github.com/jessicaxu0605'>Github</a>
                </div>
            ),
            delay: 2000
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
            delay: 2500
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
        <>
            <div className='absolute w-full h-full'>
                <SlideContainer width={"103vw"} slideNum={slideNum}>
                    <>
                        {width && width > 1200 &&
                            <div
                                className='absolute overflow-visible'
                                style={{width: '110vh', right: "-12vw", top: "35vh"}}
                            >
                                <img src={cloud4}/>
                            </div>
                        }
                        <div
                            className='absolute overflow-visible'
                            style={{width: '130vh', left: "-10vw", top: "5vh"}}
                        >
                            <img src={cloud1}/>
                        </div>
                    </>
                </SlideContainer>
            </div>
            <div>
                <SlideContainer width={"110vw"} slideNum={slideNum}>
                    <>
                        {width && width > 1350 &&
                            <div
                                className='absolute overflow-visible -z-30'
                                style={{width: '85vh', left: "20vw", top: "12vh"}}
                            >
                                <img src={cloud2}/>
                            </div>}
                        <div
                            className='absolute overflow-visible'
                            style={{width: '90vh', right: width && width > 1200 ? "15vw" : "-20vw", top: "58vh"}}
                        >
                            <img src={cloud5}/>
                        </div>

                    </>
                </SlideContainer>
            </div>
            <div>
                <div className='w-full h-full pt-32 pb-64'>
                    {slideIn.map((animation, i) => (
                        <animated.div style={animation} key={i}>
                            {components[i].jsx}
                        </animated.div>
                    ))}
                </div>
            </div>
        </>
    )
}
