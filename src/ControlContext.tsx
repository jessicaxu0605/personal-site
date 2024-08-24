import {createContext, PropsWithChildren, useState} from "react"

type TControlContext = {
    numSlides: number,
    setNumSlides: (value: number) => void,
    curSlide: number,
    prevSlide: number,
    toNextSlide: () => void,
    toPrevSlide: () => void,
    direction: "next" | "prev",
    transitionDurationMs: number,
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
    movementProgress: 0,
    setMovementProgress: (value: number) => {},
})

export function ControlContextProvider({ children }: PropsWithChildren) {
    const transitionDurationMs = 1000
    const [numSlides, setNumSlides] = useState<number>(0)
    const [curSlide, setCurSlide] = useState<number>(0)
    const [prevSlide, setPrevSlide] = useState<number>(0)
    const [direction, setDirection] = useState<"next" | "prev">("next")

    const [movementProgress, setMovementProgress] = useState<number>(0)
    const [duration, setDuration] = useState<number>(0)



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
                movementProgress,
                setMovementProgress,
            }}
        >
            {children}
        </controlContext.Provider>
    )
}