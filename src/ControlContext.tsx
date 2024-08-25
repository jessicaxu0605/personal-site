import {createContext, PropsWithChildren, useEffect, useRef, useState} from "react"

type TControlContext = {
    numSlides: number,
    setNumSlides: (value: number) => void,
    curSlide: number,
    // prevSlide: number,
    toNextSlide: () => void,
    toPrevSlide: () => void,
    direction: "next" | "prev",
    transitionDurationMs: number,
    transitionState: 'next' | 'prev' | 'none',
    transitioning: boolean

    movementProgress: number,
    setMovementProgress: (value: number) => void,
    duration: number,
    movementState: 'left'|'right'|'none',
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
    movementProgress: 0,
    setMovementProgress: (value: number) => {},
    duration: 0,
    movementState: 'none',
    transitionState: 'none',
    transitioning: false,
})

export function ControlContextProvider({ children }: PropsWithChildren) {
    const buffer=0.1
    const transitionDurationMs = 1000
    const [numSlides, setNumSlides] = useState<number>(0)
    const [curSlide, setCurSlide] = useState<number>(0)
    const [prevSlide, setPrevSlide] = useState<number>(0)
    const [direction, setDirection] = useState<"next" | "prev">("next")
    const [transitionState, setTransitionState] = useState<"next" | "prev" | 'none'>('none')
    const [transitioning, setTransitioning] = useState<boolean>(false)

    const totalDuration = 3000
    const [movementProgress, setMovementProgress] = useState<number>(buffer)
    const [movementState, setMovementState] = useState<'left'|'right'|'none'>('none')
    const [duration, setDuration] = useState<number>(0)


    const handleKeyDown = (event: KeyboardEvent) => {
        if(transitioning) {
            return
        }

        switch (event.key.toLowerCase()) {
            case "arrowright":
            case "d":
                event.preventDefault();
                setDuration(totalDuration * (1-movementProgress))
                setMovementState('right')
                break;
            case "arrowleft":
            case "a":
                event.preventDefault();
                setDuration(totalDuration * (movementProgress))
                setMovementState('left')
                break;
            default:
                break;
        }
    };

    const handleKeyUp = (event: KeyboardEvent) => {
        switch (event.key.toLowerCase()) {
            case "arrowright":
            case "d":
            case "arrowleft":
            case "a":
                setMovementState('none')
                break;
            default:
                break;
        }
    };

    const toNextSlide = () => {
        setDirection("next")
        setCurSlide(curSlide => {
            setPrevSlide(curSlide)
            return ((curSlide + 1) % numSlides)
        })
    }
    const toPrevSlide = () => {
        setDirection("prev")
        setCurSlide(curSlide => {
            setPrevSlide(curSlide)
            return ((curSlide - 1 + numSlides) % numSlides)
        })
    }

    // init listeners
    // useEffect(()=>{
    //
    // },[movementProgress])

    function transition(direction: 'next' | 'prev') {
        if (transitioning) return

        setTransitioning(true)
        // window.removeEventListener('keydown', handleKeyDown);
        // window.removeEventListener('keyup', handleKeyUp);

        setMovementState('none')
        setDuration(transitionDurationMs)
        setTransitionState(direction)
        direction === 'next' ? toNextSlide(): toPrevSlide()
        setTimeout(() => {

            setTransitionState('none')
            // window.addEventListener('keydown', handleKeyDown);
            // window.addEventListener('keyup', handleKeyUp);
            setTransitioning(false)
        }, transitionDurationMs + 100)
    }

// handle transitions
    useEffect(()=>{
        if(transitioning) return

        if (movementProgress === 0.) {
            transition('prev')
        } else if (movementProgress === 1) {
            transition('next')
        }

        window.addEventListener('keydown', handleKeyDown);
        window.addEventListener('keyup', handleKeyUp);
        return() => {
            window.removeEventListener('keydown', handleKeyDown);
            window.removeEventListener('keyup', handleKeyUp);
        }

    },[movementProgress, transitioning])

    return (
        <controlContext.Provider
            value={{
                numSlides,
                setNumSlides,
                curSlide,
                // prevSlide,
                toNextSlide,
                toPrevSlide,
                direction,
                transitionDurationMs,
                movementProgress,
                setMovementProgress,
                duration,
                movementState,
                transitionState,
                transitioning,
            }}
        >
            {children}
        </controlContext.Provider>
    )
}