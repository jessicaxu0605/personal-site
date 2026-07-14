import {TSlideNumProp} from "../SlidesCarousel.tsx";
import SlideContainer from "./SlideContainer.tsx";
import mountain1 from "../../assets/mountain1.svg";
import hills1 from "../../assets/hills1.svg";
import hills2 from "../../assets/hills2.svg";
import cloud3 from "../../assets/cloud3.svg";
import blurMask from "../../assets/blur-mask.svg";
import {colorScheme} from "../../theme/colorScheme.js.ts";
import {animated, useSprings} from "@react-spring/web";
import {useContext, useState} from "react";
import {controlContext} from "../../ControlContext.tsx";

export default function AboutSlide({slideNum}: TSlideNumProp) {
    const {transitionState, movementState} = useContext(controlContext)
    const [, setTransitionComplete] = useState<boolean>(false);

    const components = [
        {
            jsx: (
                <div>
                    <h2 className='font-header text-6xl pb-4 pt-4' style={{color: colorScheme.textPrimary,}}>
                        About Me
                    </h2>
                    <p className='font-body text-md' style={{color: colorScheme.textPrimary}}>
                        Hi, I'm Jessica, a third-year Software Engineering student at the University of Waterloo.
                    </p>
                </div>),
            delay: 1000
        },
        {
            jsx: (
                <p className='font-body text-md' style={{color: colorScheme.textPrimary}}>
                    I'm a software engineer with experience building scalable full-stack systems, data infrastructure, and AI-powered products. Through internships at Rippling, Bloomberg, Shopify, and Cynorix, I've worked across backend services, APIs, data pipelines, cloud infrastructure, and user-facing applications.
                </p>
            ),
            delay: 2000
        },
        {
            jsx: (
                <p className='font-body text-md' style={{color: colorScheme.textPrimary}}>
                    In my free time, I love to explore all kinds of art, particularly sketching, digital artwork, and graphic design. I enjoy staying active through running and working out, and I'm currently learning to play the guitar (although, I'm not very good yet ☹).                </p>
            ),
            delay: 2500
        }
    ]
    const slideIn = useSprings(
        components.length,
        components.map((component, i) => ({
            from: {transform: 'translateY(100%)', opacity: 0},
            to: {transform: 'translateX(0%)', opacity: 1, backdropFilter: 'blur(10px)', WebkitBackdropFilter:'blur(10px)'},
            delay: component.delay,
            config: {tension: 40, friction: 10},
            onRest: () => { if (i=== components.length - 1) setTransitionComplete(true)}
        }))
    )

    return(
        <>
            <div className='absolute w-full h-full flex flex-row items-end'>
                <img src={cloud3} className='relative' style={{right: '10vw', top: '10vh', height: '130vh'}}/>
            </div>
            <div className='absolute w-full h-full'>
            <SlideContainer width={"120vw"} slideNum={slideNum}>
                {/*wtf fix this positioning*/}
                <div className='absolute w-full h-full flex flex-row justify-start items-end mb-16'>
                    <img src={mountain1} className='absolute' style={{right: '10vw', minWidth: '150vh'}}/>
                    <img src={hills1} className='absolute w-full' style={{left: '-30vw'}}/>
                    <img src={hills2} className='absolute w-full' style={{right: '-20vw'}}/>
                </div>

            </SlideContainer>
            </div>
            <div className='absolute w-full h-full'>
                <SlideContainer width={900} slideNum={slideNum}>
                    <div className='w-full h-full pt-16 pb-64'>
                        <div className='flex flex-row justify-center items-start mb-16 '>
                            {slideIn.map((animation, i) => (
                                <animated.div style={{...animation,
                                    backdropFilter: transitionState==='none' && movementState==='none' ? 'blur(10px)' : '',
                                    WebkitBackdropFilter: transitionState === 'none' && movementState==='none'? 'blur(10px)' : '',
                                    maskImage: `url(${blurMask})`,
                                    WebkitMaskImage: `url(${blurMask})`,
                                    backgroundColor: 'rgba(173, 205, 212, 0.1)',
                                    padding: 35,}} key={i}>
                                            <div className="p-4 w-64 h-72"
                                            >
                                                {components[i].jsx}
                                            </div>
                                </animated.div>
                                ))}
                        </div>
                    </div>
                </SlideContainer>
            </div>
        </>
    )
}
