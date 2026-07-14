import Character from "./Character";
import {useEffect, useRef, useState} from "react";
import {colorScheme} from "./theme/colorScheme.js.ts";
const Container = () => {
    const containerRef = useRef<HTMLDivElement>(null);
    const [containerWidth, setContainerWidth]= useState<null | number>(null);
    const spriteWidth = 192

    useEffect(() => {
        function setWidth() {
            if (containerRef.current) {
                setContainerWidth(containerRef.current.offsetWidth);
            }
        }
        setWidth();

        window.addEventListener('resize', setWidth);

        return () => window.removeEventListener('resize', setWidth);
    }, []);

    return (
        <div className='py-16 absolute w-full h-full pointer-events-none'>
            <div
                ref={containerRef}
                className="relative w-full h-full" //flex justify-center items-center
            >
                {containerWidth && <Character maxX={containerWidth - spriteWidth}/>}
            </div>
            <div className="fixed bottom-0 h-16 w-full" style={{ backgroundColor: colorScheme.ground}}/>
            {/*backgroundImage: `url(${wattendanceScreenshot})`, backgroundPositionY:'60%',*/}
        </div>
    )
}

export default Container;
