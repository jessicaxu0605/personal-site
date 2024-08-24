import './App.css'
import Container from './Container'
import {colorScheme} from "./theme/colorScheme.js.ts";
import BackgroundSlides from "./slides/BackgroundSlides.tsx";
import MainSlides from "./slides/main-slides/MainSlides.tsx";
import {ControlContextProvider} from "./ControlContext.tsx";
import Noise from "./Noise.tsx";
import {useEffect, useState} from "react";
import {NextButton, PrevButton} from "./slides/ManualSlideControls.tsx";
import {FaCaretRight} from "react-icons/fa6";

function App() {

    return (
        <ControlContextProvider>
            <div className="w-full h-full absolute" style={{
                zIndex: -10,
                background: `linear-gradient(to bottom, ${colorScheme.backgroundDark} 40%, ${colorScheme.backgroundLight})`,
            }}/>
            <div className="relative p-0 m-0 overflow-hidden" style={{width: "100vw", height: "100vh"}}>
                {/*<div className='absolute w-full h-full' style={{backgroundColor: colorScheme.background}}/>*/}
                <MainSlides/>
                <Container/>
                <div className="fixed right-0" style={{top: "45vh"}}><NextButton/></div>
                <div className="fixed left-0" style={{top: "45vh"}}><PrevButton/></div>
                <Noise/>
            </div>

        </ControlContextProvider>
    )
}

export default App
