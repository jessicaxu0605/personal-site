import {createContext, PropsWithChildren, useEffect, useState} from "react"

type TControlContext = {
    numSlides: number,
    setNumSlides: (value: number) => void,
    curSlide: number,
    prevSlide: number,
    toNextSlide: () => void,
    toPrevSlide: () => void,
    direction: "next" | "prev",
    transitionDurationMs: number,
    duration: number,
    setDuration: (value: number) => void,
    movementProgress: number,
    setMovementProgress: (value: number) => void,
}

export const controlContext:React.Context<TControlContext> = createContext<TControlContext>({
    numSlides: 0,
    setNumSlides: (value: number) => {},
    curSlide: -1,
    prevSlide: -1,
    toNextSlide: () => {},
    toPrevSlide: () => {},
    direction: "next",
    transitionDurationMs: 1000,

    duration: 0,
    setDuration: (value: number) =>{},
    movementProgress: 0,
    setMovementProgress: (value: number) => {},

})

export function ControlContextProvider({ children }: PropsWithChildren) {
    const transitionDurationMs = 1000
    const [numSlides, setNumSlides] = useState<number>(0)
    const [curSlide, setCurSlide] = useState<number>(0)
    const [prevSlide, setPrevSlide] = useState<number>(0)
    const [direction, setDirection] = useState<"next" | "prev">("next")

    const totalDuration = 3000 //3 seconds to cross whole screen
    const [duration, setDuration] = useState<number>(0)
    const [movementProgress, setMovementProgress] = useState<number>(0)

    useEffect(()=>{


        const handleKeyDown = (event: KeyboardEvent) => {
            switch (event.key.toLowerCase()) {
                case "arrowright":
                case "d":
                    event.preventDefault();
                    setStartTime(performance.now())
                    setDuration((totalDuration * (1-movementProgress)))
                    break;
                case "arrowleft":
                case "a":
                    event.preventDefault();
                    setStartTime(performance.now())
                    setDuration(totalDuration * (movementProgress))
                    break;
                default:
                    break;
            }
        };
        const handleKeyUp = (event: KeyboardEvent) => {
            let curX = getCurX()
            if (!curX) return

            switch (event.key.toLowerCase()) {
                case "arrowright":
                case "d":
                case "arrowleft":
                case "a":
                    setSpriteState({direction: "forward", isMoving: false})
                    setTransform(`translateX(${curX}px)`);
                    break;
                default:
                    break;
            }
        };

        const toNextSlide = () => {
            window.removeEventListener('keydown', handleKeyDown);
            window.removeEventListener('keyup', handleKeyUp);
            setDirection("next")
            setCurSlide(curSlide => {
                setPrevSlide(curSlide)
                return ((curSlide + 1) % numSlides)
            })
            setTimeout(() => {
                window.addEventListener('keydown', handleKeyDown);
                window.addEventListener('keyup', handleKeyUp);
            }, transitionDurationMs)
        }
        const toPrevSlide = () => {
            window.removeEventListener('keydown', handleKeyDown);
            window.removeEventListener('keyup', handleKeyUp);
            setDirection("prev")
            setCurSlide(curSlide => {
                setPrevSlide(curSlide)
                return ((curSlide - 1 + numSlides) % numSlides)
            })
            setTimeout(() => {
                window.addEventListener('keydown', handleKeyDown);
                window.addEventListener('keyup', handleKeyUp);
            }, transitionDurationMs)
        }

        const checkOnEdge = (setInterval(()=>{
            if (movementProgress === 0.) {
                toPrevSlide()
            } else if (movementProgress === 1) {
                toNextSlide()
            }
        }, 100))

        window.addEventListener('keydown', handleKeyDown);
        window.addEventListener('keyup', handleKeyUp);

        return () => {
            clearInterval(checkOnEdge);
            window.removeEventListener('keydown', handleKeyDown);
            window.removeEventListener('keyup', handleKeyUp);
        }
    },[movementProgress])

    return (
        <controlContext.Provider
            value={{
                numSlides,
                setNumSlides,
                curSlide,
                prevSlide,
                toNextSlide,
                toPrevSlide,
                direction,
                transitionDurationMs,
                duration,
                setDuration,
                movementProgress,
                setMovementProgress,
            }}
        >
            {children}
        </controlContext.Provider>
    )
}