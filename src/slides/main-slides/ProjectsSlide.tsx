import SlideContainer from "./SlideContainer.tsx";
import {colorScheme} from "../../theme/colorScheme.js.ts";
import {TSlideNumProp} from "../SlidesCarousel.tsx";
import wattendanceScreenshot from "../../assets/wattendanceScreenshot.png"
import taskMateScreenshot from "../../assets/taskMateScreenshot.png"
import emoticonScreenshot from "../../assets/emoticonScreenshot.png"
import {CSSProperties, useContext, useState} from "react";
import {controlContext} from "../../ControlContext.tsx";
import cloud6 from "../../assets/cloud6.svg";
import cloud7 from "../../assets/cloud7.svg";
import cloud8 from "../../assets/cloud8.svg";
import bgMountains from "../../assets/bg-mountains.svg";

type TBillboardProps = {
    name: string,
    image: string,
    desc: string,
    tools: string,
}

type TScrollerProps = {
    tools: string
}

function Scroller ({tools}: TScrollerProps) {
    const {shadow} = useContext(controlContext)
    const [isScrolling, setIsScrolling] = useState<boolean>(true)

    // useEffect(() => {
    //     if(movementState!='none') {
    //         setIsScrolling(false)
    //     }
    // }, [movementState]);

    const text = 'Technologies Used: ' + tools
    const duration = 150 * text.length
    const scrollStyle = {"--speed": `${duration}ms`} as CSSProperties

    return(
        <div className={`p-1  mt-5 bg-textPrimary ${shadow}`} style={{width: '65vh'}}>
            <div className='flex overflow-hidden bg-scrollSignGreen py-1'>
            {isScrolling ?
                <>
                    <div className='infiniteScroll' style={scrollStyle}>
                        <p className='font-mono text-white whitespace-nowrap px-2'><span className='text-orange'> Technologies Used: </span>{tools}</p>
                    </div>
                    <div className='infiniteScroll' style={scrollStyle}>
                        <p className='font-mono text-white whitespace-nowrap px-2'><span className='text-orange'> Technologies Used: </span>{tools}
                        </p>
                    </div>
                    <div className='infiniteScroll' style={scrollStyle}>
                        <p className='font-mono text-white whitespace-nowrap px-2'><span className='text-orange'> Technologies Used: </span>{tools}
                        </p>
                    </div>
                </>
                :
                <div className="cursor-pointer" onClick={()=>setIsScrolling(true)}>
                    <p className='font-mono text-white whitespace-nowrap px-4'>Technologies Used: Click Here!</p>
                </div>
            }
            </div>
        </div>
    )
}

function Billboard({name, image, desc, tools}: TBillboardProps) {
    const { shadow} = useContext(controlContext)

    return (
        <div className="flex flex-col items-center mx-10">
            <h3 className={`font-subheading text-6xl font-bold ${shadow}`}
                style={{color: colorScheme.textPrimary, marginBottom: -16}}>{name}</h3>
            <div className={`p-1 pb-0 bg-textPrimary rounded-t-lg ${shadow}`} style={{width: '65vh'}}>
                <div className="overflow-hidden rounded-t-md">
                    <img src={image} alt={'screenshot of the Wattendance interface'}
                         style={{width: '100%'}}/>

                </div>
            </div>
            <div className={`bg-textPrimary h-2 ${shadow}`} style={{width: 'calc(100% + 20px)'}}/>

            <Scroller tools={tools}/>

            <div className={`p-1 bg-textPrimary rounded-lg mt-5 mb-20 ${shadow}`} >
                <div className="overflow-hidden rounded-md bg-white p-5"
                >
                    <h3 className='font-body text-left text-textPrimary'>{desc}</h3>
                </div>
            </div>
            <div className="absolute bottom-0 flex flex-row -z-10">
                <div className={`w-5 mx-32 bg-textPrimary ${shadow}`} style={{height: '60vh'}}/>
                <div className={`w-5 mx-32 bg-textPrimary ${shadow}`} style={{height: '60vh'}}/>
            </div>
        </div>
    )
}

function Sign() {
    const {shadow} = useContext(controlContext)

    return (
        <>
        <div className='flex flex-col items-center px-20'>
            <div className={`w-5 h-10 bg-textPrimary ${shadow}`}/>
            <div className={`p-2 rounded-2xl w-80 ${shadow} z-10`} style={{backgroundColor: 'white'}}>
                <div className="p-3 rounded-lg bg-roadSignGreen">
                    <h3 className='font-roadsign text-4xl font-bold' style={{color: 'white'}}>MY PROJECTS ➞</h3>
                    <h3 className='font-roadsign text-6xl font-bold' style={{color: 'white'}}></h3>
                </div>
            </div>
            <div className={`w-5 bg-textPrimary ${shadow}`} style={{height: '40vh'}}/>
        </div>
        </>
    )
}

export default function ProjectsSlide({slideNum}: TSlideNumProp) {
    return (
        <>
            <div className='absolute w-full h-full'>
                <img src={cloud6} className='absolute' style={{left: '-10vw', top: '10vh', height: '14vh'}}/>
                <img src={cloud7} className='absolute' style={{left: '45vw', top: '42vh', height: '5vh'}}/>
                <img src={cloud8} className='absolute' style={{right: '5vw', top: '30vh', height: '10vh'}}/>
            </div>
            <div className='absolute w-full h-full'>
                <SlideContainer width={'150vw'} slideNum={slideNum}>
                    <div className='absolute h-full flex flex-row justify-start items-end mb-16 opacity-80'
                         style={{width: '150vw'}}>
                        <img src={bgMountains} className='absolute bottom-12 w-full m-0'
                             style={{minWidth: '160vw', right: '20vw'}}/>
                    </div>
                </SlideContainer>
            </div>

            <SlideContainer width={'470vh'} slideNum={slideNum}>
                <div className='w-full h-full py-16 flex flex-row items-end justify-center'>
                    <Sign/>
                    <Billboard
                        tools='Python · OpenCV · Node.js · Express.js · MySQL · React · MaterialUI · AWS · '
                        name='Wattendance'
                        image={wattendanceScreenshot}
                        desc='A web service providing completely automated and hassle-free attendance tracking. Using facial recognition Wattendance identifies students entering a classroom or lecture hall, recording and updating attendance in real time.'
                    />
                    <Billboard
                        tools='Django · React · Typescript · Tailwind · ORM · Postgres · '
                        name='TaskMate'
                        image={taskMateScreenshot}
                        desc="A web application that simplifies task management, offering an intuitive drag-and-drop interface, visual time blocking, and multiple calendars to organize and prioritize tasks."
                    />
                    <Billboard
                        tools='NumPy · OpenCV · Scikit-Learn · Node.js · React'
                        name='Emoticon'
                        image={emoticonScreenshot}
                        desc="Neural network with forward and backward propogation, training, and prediction algorithms developed from scratch using matrix operations to classify the expression of a hand-drawn emoticon. Users may test the network through a web-based interface."
                    />
                    <div className='m-32'></div>
                </div>
            </SlideContainer>
        </>
    )
}
