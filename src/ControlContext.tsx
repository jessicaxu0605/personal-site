import {createContext, PropsWithChildren, useEffect, useState} from "react"

type TControlContext = {
    numSlides: number,
    setNumSlides: (value: number) => void,
    curSlide: number,
    // prevSlide: number,
    transition: (direction: 'next' | 'prev') => void,
    // toNextSlide: () => void,
    // toPrevSlide: () => void,
    direction: "next" | "prev",
    transitionDurationMs: number,
    transitionState: 'next' | 'prev' | 'none',
    transitioning: boolean
    movementProgress: number,
    setMovementProgress: (value: number) => void,
    duration: number,
    setTotalDuration: (value: number) => void,
    movementState: 'left'|'right'|'none',
    shadow: 'drop-shadow-lg' | '',
    jumpContext: TJumpContext
}

type TJumpContext = {
    isJumping: boolean
    setIsJumping: (value:  boolean) => void,
}

export const controlContext:React.Context<TControlContext> = createContext<TControlContext>({
    numSlides: 0,
    setNumSlides: () => {},
    curSlide: -1,
    // prevSlide: -1,
    transition: () => {},
    // toNextSlide: () => {},
    // toPrevSlide: () => {},
    direction: "next",
    transitionDurationMs: 1000,
    movementProgress: 0,
    setMovementProgress: () => {},
    duration: 0,
    setTotalDuration: () => {},
    movementState: 'none',
    transitionState: 'none',
    transitioning: false,
    shadow: '',
    jumpContext: {
        isJumping: false,
        setIsJumping: () => {},
    }
})

export function ControlContextProvider({ children }: PropsWithChildren) {
    const buffer=0.1
    const transitionDurationMs = 1000
    const [numSlides, setNumSlides] = useState<number>(0)
    const [curSlide, setCurSlide] = useState<number>(0)
    const [, setPrevSlide] = useState<number>(0)
    const [direction, setDirection] = useState<"next" | "prev">("next")
    const [transitionState, setTransitionState] = useState<"next" | "prev" | 'none'>('none')
    const [transitioning, setTransitioning] = useState<boolean>(false)

    const [totalDuration, setTotalDuration] = useState<number>(3000)
    const [movementProgress, setMovementProgress] = useState<number>(buffer)
    const [movementState, setMovementState] = useState<'left'|'right'|'none'>('none')
    const [duration, setDuration] = useState<number>(0)


    const [isJumping, setIsJumping] = useState<boolean>(false)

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
            case "arrowup":
            case "w":
                event.preventDefault();
                setIsJumping(true)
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
                // toNextSlide,
                // toPrevSlide,
                transition,
                direction,
                transitionDurationMs,
                movementProgress,
                setMovementProgress,
                duration,
                setTotalDuration,
                movementState,
                transitionState,
                transitioning,
                shadow: movementState==='none' && transitionState ==='none' ? 'drop-shadow-lg' : '',
                jumpContext: {isJumping, setIsJumping},
            }}
        >
            {children}
        </controlContext.Provider>
    )
}
