import SlideContainer from "./SlideContainer.tsx";
import {TSlideNumProp} from "../SlidesCarousel.tsx";
import cloud2 from "../../assets/cloud2.svg";
import cloud8 from "../../assets/cloud8.svg";
import cloud3 from "../../assets/cloud3.svg";
import {useContext} from "react";
import {controlContext} from "../../ControlContext.tsx";
import seagullArt from '../../assets/gallery/seagullArt.png';
import boatArt from '../../assets/gallery/boatArt.png';
import lemonArt from '../../assets/gallery/lemonArt.png';
import treeArt from '../../assets/gallery/treeArt.png';
import appleArt from '../../assets/gallery/appleArtBright.jpg';

import sparkVideo from '../../assets/gallery/sparkVideo.mp4'
import ufoVideo from '../../assets/gallery/ufoVideo.mp4'
import atomVideo from '../../assets/gallery/atomVideo.mp4'

import teacupVideo from '../../assets/gallery/teacupVideo.mp4'
import teapotVideo from '../../assets/gallery/teapotVideo.mp4'

import filmStrip1 from "../../assets/filmStrip1.svg";
import filmStrip2 from "../../assets/filmStrip2.svg";

import {colorScheme} from "../../theme/colorScheme.js.ts";
import blurMask from "../../assets/blur-mask.svg";


type TPhotoFrameProps = {
    src: string,
    alt: string,
    height: number | string,
    width: number | string,
}
function PhotoFrame({src, alt, height, width}: TPhotoFrameProps) {
    const {shadow} = useContext(controlContext)
    return(
        <div className={'bg-white p-5 ' + shadow} style={{height: height, width: width}}>
            <img src={src} alt={alt}/>
        </div>
    )
}


function FilmStrip1() {
    const {shadow} = useContext(controlContext)

    const videos = [
        {src: sparkVideo, bg: 'white'},
        {src: atomVideo, bg: 'rgb(57, 57, 57)'},
        {src: ufoVideo, bg: 'white'}
    ]
    return (
        <div
            className={'border-t-8 border-b-8 border-black rounded-lg flex flex-col items-center relative' + shadow}
            style={{width: '40vh'}}>
            {videos.map(video => (
                <div className='flex flex-row items-center justify-center'>
                    <div style={{width: '30vh', overflow: 'hidden'}}>
                        <video
                            autoPlay
                            muted
                            loop
                            playsInline
                            className='z-10 bg-white px-0'
                            style={{width: '32vh', height: '21.5vh', backgroundColor: video.bg }}
                        >
                            <source src={video.src} type="video/mp4"/>
                            Your browser does not support the video tag.
                        </video>
                    </div>

                    <div className='absolute w-full h-auto z-10'>
                        <img src={filmStrip1} className={shadow}/>
                    </div>
                </div>
            ))}

        </div>
    )
}

function FilmStrip2() {
    const {shadow} = useContext(controlContext)

    const videos = [
        {src: teacupVideo, bg: 'rgb(214, 227, 229)'},
        {src: teapotVideo, bg: 'rgb(216, 204, 187)'},
    ]
    return (
        <div
            className={'border-x-8 border-black rounded-lg flex flex-row justify-center items-center relative' + shadow}
            style={{height: '31.2vh'}}>
            {videos.map(video => (
                <div className='flex flex-col items-center justify-center'>
                    <div style={{overflow: 'hidden'}} className="bg-amber-500 flex flex-row items-center">
                        <video
                            autoPlay
                            muted
                            loop
                            playsInline
                            className='z-10 bg-white px-0'
                            style={{width: '30vh', height: '21.5vh', backgroundColor: video.bg }}
                        >
                            <source src={video.src} type="video/mp4"/>
                            Your browser does not support the video tag.
                        </video>
                    </div>

                    <div className='absolute z-10' style={{width: '30.1vh'}}>
                        <img src={filmStrip2} className={shadow}/>
                    </div>
                </div>
            ))}

        </div>
    )
}



export default function GallerySlide({slideNum}: TSlideNumProp) {
    const {transitionState, movementState} = useContext(controlContext)
    return (
        <>
            <div className="absolute w-full h-full -z-20">

                <div
                    className='absolute overflow-visible'
                    style={{width: '150vh', left: "-5vw", top: "25vh"}}
                >
                    <img src={cloud3}/>
                </div>
                <div
                    className='absolute overflow-visible'
                    style={{width: '110vh', right: "-12vw", top: "5vh"}}
                >
                    <img src={cloud2}/>
                </div>
                <div
                    className='absolute overflow-visible opacity-80'
                    style={{width: '50vh', right: "5vw", top: "65vh"}}
                >
                    <img src={cloud8}/>
                </div>
            </div>
            <SlideContainer slideNum={slideNum} width={'410vh'}>
                <div className='relative right-96'>
                    <div className='absolute' style={{left: '-30vh', top: '5vh'}}>
                        <div style={{
                            backdropFilter: transitionState === 'none' && movementState === 'none' ? 'blur(10px)' : '',
                            WebkitBackdropFilter: transitionState === 'none' && movementState === 'none' ? 'blur(10px)' : '',
                            maskImage: `url(${blurMask})`,
                            WebkitMaskImage: `url(${blurMask})`,
                            backgroundColor: 'rgba(173, 205, 212, 0.1)',
                            padding: 35,
                        }}>
                            <div className="p-4 w-80 h-72"
                            >
                                <h2 className='font-header text-7xl pb-4 pt-4'
                                    style={{color: colorScheme.textPrimary,}}>
                                    Gallery
                                </h2>
                                <p className='font-body text-md text-left' style={{color: colorScheme.textPrimary}}>
                                    All of the artwork on this website was hand-drawn by me. <br/>
                                    Here's some more of my art!
                                </p>
                            </div>
                        </div>
                    </div>
                    <div className='absolute' style={{top: '38vh', left: '5vh', transform: `rotate(${-3}deg)`}}>
                        <PhotoFrame src={boatArt} alt={'digital painting of a boat on a sunny day'} height={'50vh'}
                                    width={'50vh'}/>
                    </div>
                    <div className='absolute' style={{top: "3vh", left: '30vh', transform: `rotate(${2}deg)`}}>
                        <PhotoFrame src={seagullArt} alt={'digital painting of seagulls flying over a blue cabin'}
                                    height={'50vh'} width={'50vh'}/>
                    </div>
                    <div className='absolute' style={{top: "56vh", left: '70vh', transform: `rotate(${2}deg)`}}>
                        <FilmStrip2/>
                    </div>
                    <div className='absolute' style={{top: "5vh", left: '90vh', transform: `rotate(${-12}deg)`}}>
                        <PhotoFrame src={appleArt} alt={'digital painting of apples'}
                                    height={'50vh'} width={'50vh'}/>
                    </div>
                    <div className='absolute -z-10' style={{top: "14vh", left: '140vh', transform: `rotate(${-1}deg)`}}>
                        <PhotoFrame src={lemonArt} alt={'digital painting of a lemon tree'}
                                    height={'72.5vh'} width={'50vh'}/>
                    </div>
                    <div className='absolute' style={{top: "16vh", left: '200vh', transform: `rotate(${2}deg)`}}>
                        <PhotoFrame src={treeArt} alt={'digital painting of sunlight passing through trees'}
                                    height={'72.5vh'} width={'50vh'}/>
                    </div>
                    <div className='absolute' style={{top: "5vh", left: '250vh', transform: `rotate(${-8}deg)`}}>
                        <FilmStrip1/>
                    </div>
                    <div className='w-72'></div>
                </div>
            </SlideContainer>
        </>
    )
}