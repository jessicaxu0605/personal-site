import Django from "../../assets/stamps/django.svg"
import Docker from "../../assets/stamps/docker.svg"
import Express from "../../assets/stamps/express.svg"
import Flask from "../../assets/stamps/flask.svg"
import Kubernetes from "../../assets/stamps/kubernetes.svg"
import Next from "../../assets/stamps/next.svg"
import Node from "../../assets/stamps/node.svg"
import React from "../../assets/stamps/react.svg"
import ReactNative from "../../assets/stamps/react-native.svg"
import SQL from "../../assets/stamps/sqlv2.svg"
import GCP from "../../assets/stamps/gcp.svg"
import AWS from "../../assets/stamps/aws.svg"

import folder from "../../assets/folder.svg"

import SlideContainer from "./SlideContainer.tsx";
import {TSlideNumProp} from "../SlidesCarousel.tsx";
import {useContext, useState} from "react";
import {controlContext} from "../../ControlContext.tsx";
import {animated, useTransition} from "@react-spring/web";
import bgMountains from "../../assets/bg-mountains.svg";

type TStampProps = {
    name: string,
    src: string,
    rotation: number,
    showLabel: boolean
}

function Stamp ({ name, src, rotation, showLabel }:TStampProps){
    const {transitionState} = useContext(controlContext);

    const transitions = useTransition(showLabel,{
        from: { maxHeight: '0px', transform: `rotateX(90deg)`, transformOrigin: 'top'},
        enter: { maxHeight: '100px', transform: `rotateX(0deg)` },  // Adjust the height to the content's full height
        leave: { maxHeight: '0px', transform: `rotateX(90deg)`, transformOrigin: 'top'},
        config: { tension: 200, friction: 20 },
    });

    return (
        <div className='pb-8 flex flex-col items-center'>
            <div style={{height: '16vh', width:'14vh'}} className="py-3">
                <img src={src} className={`h-full ${transitionState === 'none' ? "drop-shadow-lg" : ""}`}
                     style={{transform: `rotate(${rotation}deg)`}} alt={name}/>
            </div>

            {transitions((style, item) =>
                item ? (
                    <animated.div style={style}>
                        <div
                            style={{
                                transform: `rotate(${-rotation / 3}deg)`,
                                width: `${name.length * 10}px`,
                                maxWidth: '15vh',
                            }}
                            className={`bg-white ${transitionState === 'none' ? 'drop-shadow-lg' : ''}`}
                        >
                            <p className='font-mono text-sm text-textPrimary w-full'>{name}</p>
                        </div>
                    </animated.div>
                ) : null
            )}
        </div>
    )
}

export default function TechnologiesSlide({slideNum}: TSlideNumProp) {
    const {transitionState} = useContext(controlContext);
    const [showLabels, setShowLabels] = useState(false)

    const rotations = [-8, 4, 2, 5, -6, 1, 3, -3, 6]

    const page1 = [
        [React, "React JS"],
        [ReactNative, "React Native"],
        [Next, "Next.js"],
        [Express, "Express.js"],
        [Django, "Django"],
        [Flask, "Flask"]
    ]
    const page2 = [
        [SQL, "SQL(Postgres & MySQL)"],
        [Node, "Node.js"],
        [Kubernetes, "Kubernetes"],
        [Docker, "Docker"],
        [GCP, "Google Cloud Platform"],
        [AWS, "Amazon Web Services"]
    ]

    return(
        <>
            <div style={{minWidth: '120vw'}} className='overflow-hidden bg-amber-500'>
                <div className='absolute h-full flex flex-row justify-start items-end mb-16 opacity-80 -z-10 '
                     style={{minWidth: '150vw'}}>
                    <img src={bgMountains} className='absolute bottom-12 w-full m-0'
                         style={{minWidth: '160vw', right: '20vw'}}/>
                </div>
            </div>
            <SlideContainer width={'100vw'} slideNum={slideNum}>
                <>

                    <div className='w-full h-full pb-16 flex flex-col justify-center items-center'>
                        <div className='absolute -z-10' style={{height: '80vh'}}><img src={folder}
                                                                                      className={`w-full h-full ${transitionState === 'none' ? "drop-shadow-lg" : ""} -z-10`}/>
                        </div>
                        <div className='flex flex-row'>
                            <div style={{width: '50vh', height: '70vh', marginRight: '12vh'}}>
                                <div
                                    className='ml-5 mt-5'
                                >
                                    <p className='font-mono text-xl font-bold text-textPrimary w-full'>
                                        Tools and Technologies <br/>
                                        Collection
                                    </p>
                                    <button
                                        onClick={() => setShowLabels(showLabels => !showLabels)}
                                        className={`hover:font-bold font-mono text-sm text-textPrimary p-0 mt-1 mb-4 bg-white rounded-none ${transitionState === 'none' ? "drop-shadow-lg" : ""}`}
                                    >
                                        {showLabels ? '〈 Hide Labels 〉' : '〈 Show Labels 〉'}
                                    </button>
                                </div>
                                <div className='flex flex-row py-5 flex-wrap px-2 justify-evenly'>
                                    {page1.map((item, i) => (
                                        <Stamp showLabel={showLabels} src={item[0]} name={item[1]}
                                               key={'page1-stamp' + i} rotation={rotations[i % rotations.length]}/>
                                    ))}
                                </div>
                            </div>
                            <div style={{width: '50vh', height: '70vh', marginLeft: '12vh'}}>
                                <div className='flex flex-row py-5 flex-wrap px-2'>
                                    {page2.map((item, i) => (
                                        <Stamp showLabel={showLabels} src={item[0]} name={item[1]}
                                               key={'page2-stamp' + i}
                                               rotation={rotations[rotations.length - (i % rotations.length) - 1]}/>
                                    ))}
                                </div>
                            </div>
                        </div>
                    </div>
                </>
            </SlideContainer>
        </>

    )
}
