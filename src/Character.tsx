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
    maxX: number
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
    const {  duration, setMovementProgress, movementState, transitionState, transitioning} = useContext(controlContext)

    // for movement
    const buffer = 10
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
        return curX
    }

    const moveAnimation = useSpring({
        transform: transform,
        config: { duration: duration},
    });

    useEffect(() => {
        if(movementState==='right') {
            setSpriteState({direction: "right", isMoving: true});
            setTransform(`translateX(${maxX}px)`);
        } else if (movementState==='left') {
            setTransform(`translateX(0px)`);
            setSpriteState({direction: "left", isMoving: true});
        } else {
            const curX = getCurX()
            setSpriteState({direction: "forward", isMoving: false})
            setTransform(`translateX(${curX}px)`);
            // setMovementProgress(parseFloat(curX) / maxX)
        }
    }, [movementState]);

    useEffect(() => {
        if(transitionState==='next') {
            setSpriteState(spriteState => {
                spriteState.isMoving = false
                return spriteState
            })
            setTransform(`translateX(${buffer}px)`)
            setMovementProgress(buffer/maxX)
        } else if(transitionState==='prev') {
            setSpriteState(spriteState => {
                spriteState.isMoving = false
                return spriteState
            })
            setTransform(`translateX(${maxX - buffer}px)`)
            setMovementProgress((maxX - buffer)/maxX)
        }
    }, [transitionState])

    useEffect(()=>{
        if (!maxX) return
        const handleMovementProgress = setInterval(()=>{
            const curX = getCurX()
            setMovementProgress(parseFloat(curX) / maxX)
        },100)

        return () => {
            clearInterval(handleMovementProgress);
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