import {useEffect, useState, useRef, useContext} from "react";
import {useSpring, animated, easings} from '@react-spring/web';
import forward from "./assets/forward.svg"
import right1 from "./assets/right1.svg"
import right2 from "./assets/right2.svg"
import {controlContext} from "./ControlContext.tsx";


type TDirection = "forward"| "left" | "right";
type TSpriteState = {
    direction: TDirection;
    isMoving: boolean;
}
type TCharacterProps = {
    maxX: number | undefined
}
//
// const Character1 = ({maxX}:TCharacterProps) => {
//
//     return (
//     <>
//         <div>
//             <SlidingContainer/>
//         </div>
//         {/*<animated.div*/}
//         {/*    style={styles}*/}
//         {/*    // className="absolute bg-slate-500 w-64 h-64"*/}
//         {/*    // style={{left: `${fromCenter}px`}}*/}
//         {/*    >*/}
//
//         {/*</animated.div>*/}
//     </>
//     )
//
// }

export default Character;

function Character ({maxX}:TCharacterProps) {
    const { toNextSlide, toPrevSlide, transitionDurationMs, setMovementProgress} = useContext(controlContext)

    // for movement
    const v = 200 //speed in px/s
    const buffer = 10
    const [duration, setDuration] = useState<number>(0)
    const [transform, setTransform] = useState(`translateX(${buffer}px)`)
    const moveableRef = useRef(null);

    // sprite appearance
    const [spriteState, setSpriteState] = useState<TSpriteState>({direction: "forward", isMoving: false});
    const [walkState, setWalkState] = useState<1|2>(1)
    const spriteSize = 192

    function getCurX() {
        if (!moveableRef.current) return buffer.toString()

        const transform = getComputedStyle(moveableRef.current).transform;
        const curX = transform.match(/matrix\((.+)\)/)?.[1]?.split(', ')[4] as string;
        // console.log('Current translateX:', curX);
        return curX
    }

    const moveAnimation = useSpring({
        transform: transform,
        config: { duration: duration, easing: easings.easeOutQuad},
    });



    useEffect(()=>{
        if (maxX===undefined) return

        const handleChangeCurX = (setInterval(()=>{
            const curX = getCurX()
            if (!curX) return

            setMovementProgress(parseFloat(curX)/maxX)
            if (parseFloat(curX) === 0.) {
                window.removeEventListener('keydown', handleKeyDown);
                window.removeEventListener('keyup', handleKeyUp);
                setSpriteState(spriteState => {
                    spriteState.isMoving = false
                    return spriteState
                })
                toPrevSlide()
                setTransform(`translateX(${maxX - buffer}px)`)
                setDuration(transitionDurationMs)
                setTimeout(() => {
                    window.addEventListener('keydown', handleKeyDown);
                    window.addEventListener('keyup', handleKeyUp);
                }, transitionDurationMs)

            } else if (parseFloat(curX) === maxX) {
                window.removeEventListener('keydown', handleKeyDown);
                window.removeEventListener('keyup', handleKeyUp);
                setSpriteState(spriteState => {
                    spriteState.isMoving = false
                    return spriteState
                })
                toNextSlide()
                setTransform(`translateX(${buffer}px)`)
                setDuration(transitionDurationMs)
                setTimeout(() => {
                    window.addEventListener('keydown', handleKeyDown);
                    window.addEventListener('keyup', handleKeyUp);
                }, transitionDurationMs)
            }
        }, 100))

        const handleKeyDown = (event: KeyboardEvent) => {
            const curX = getCurX()
            if (!curX) return

            switch (event.key.toLowerCase()) {
                case "arrowright":
                case "d":
                    event.preventDefault();
                    setDuration((maxX - curX) / v * 1000)
                    setSpriteState({direction: "right", isMoving: true});
                    setTransform(`translateX(${maxX}px)`);
                    break;
                case "arrowleft":
                case "a":
                    event.preventDefault();
                    setDuration((curX) / v * 1000)
                    setTransform(`translateX(0px)`);
                    setSpriteState({direction: "left", isMoving: true});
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

        window.addEventListener('keydown', handleKeyDown);
        window.addEventListener('keyup', handleKeyUp);

        return () => {
            clearInterval(handleChangeCurX);
            window.removeEventListener('keydown', handleKeyDown);
            window.removeEventListener('keyup', handleKeyUp);
        }
    },[maxX])

    useEffect(() => {
        let walkCycle;
        if (!spriteState.isMoving) {
            setWalkState(1)
            return
        } else {
            walkCycle = (setInterval(() => {
                setWalkState(walkState => walkState === 1 ? 2 : 1)
            },200))
        }

        return () => {
            if (walkCycle) {
                clearInterval(walkCycle);
            }
        }
    },[spriteState.isMoving])

    return (
        <div className="w-full h-full absolute flex flex-col justify-end">
            <animated.div
                ref={moveableRef}
                style={{...moveAnimation}}
            >
                <img
                    src={
                        spriteState.direction === "forward"
                            ? forward
                            : (walkState===1 ? right1 : right2)
                    }
                    style={spriteState.direction==='left' ? { width: `${spriteSize}px`, height: `${spriteSize}px`, transform: 'scaleX(-1)' } : { width: `${spriteSize}px`, height: `${spriteSize}px` }}
                />
            </animated.div>
        </div>
    );
}