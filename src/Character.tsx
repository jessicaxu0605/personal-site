import {useEffect, useState, useRef, useContext, PropsWithChildren} from "react";
import {useSpring, animated} from '@react-spring/web';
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

function JumpWrapper({children}: PropsWithChildren) {
    const {isJumping, setIsJumping} = useContext(controlContext).jumpContext

    const [y, setY] = useState<number>(0)

    async function changeY(y: number) {
        await new Promise(resolve => setTimeout(resolve, 70))
        setY(y)
    }

    // stupid janky gravity simulation bc react spring can't do it
    async function jump() {
        // --TODO--: fix the math here
        // smoother to hardcode actually
        await changeY(19)
        // await changeY(36)
        await changeY(51)
        // await changeY(64)
        await changeY(75)
        // await changeY(81)
        await changeY(99)
        // await changeY(100)
        await changeY(99)
        // await changeY(81)
        await changeY(75)
        // await changeY(64)
        await changeY(51)
        // await changeY(36)
        await changeY(19)
        await changeY(0)
        setIsJumping(false)
        // t = 16 * 50
    }

    useEffect(() => {
        console.log(y)
    }, [y])

    useEffect(() => {
        if (isJumping) {
            jump()
        }
    }, [isJumping]);


    const jumpSpring = useSpring({
        transform: `translateY(${-y}px)`,
        config: { duration: 100 },
    })

    return(
        <div>
            <animated.div style={jumpSpring}>
                {children}
            </animated.div>
        </div>
    )
}

function Character ({maxX}:TCharacterProps) {
    const {duration, setMovementProgress, movementState, transitionState} = useContext(controlContext)

    // for movement
    const buffer = 10
    const [transform, setTransform] = useState(`translateX(${buffer}px)`)
    const moveableRef = useRef(null);

    // sprite appearance
    const [spriteState, setSpriteState] = useState<TSpriteState>({direction: "forward", isMoving: false});
    const [walkState, setWalkState] = useState<1|2>(1)
    const spriteSize = 192
    const [paused, setPaused] = useState<boolean>(false)

    function getCurX() {
        if (!moveableRef.current) return buffer.toString()

        const transform = getComputedStyle(moveableRef.current).transform;
        const curX = transform.match(/matrix\((.+)\)/)?.[1]?.split(', ')[4] as string;
        return curX
    }

    const moveAnimation = useSpring({
        transform: transform,
        config: { duration: duration},
        pause: paused,
        reset: false
    });

    useEffect(() => {
        if(movementState==='right') {
            setPaused(false)
            setSpriteState({direction: "right", isMoving: true});
            setTransform(`translateX(${maxX}px)`);
        } else if (movementState==='left') {
            setPaused(false)
            setTransform(`translateX(0px)`);
            setSpriteState({direction: "left", isMoving: true});
        } else {
            setPaused(true)
            setSpriteState({direction: "forward", isMoving: false})
            const curX = getCurX()
            setMovementProgress(parseFloat(curX) / maxX)
        }
    }, [movementState]);

    useEffect(() => {
        if(transitionState==='next') {
            setPaused(false)
            setSpriteState(spriteState => {
                spriteState.isMoving = false
                return spriteState
            })
            setTransform(`translateX(${buffer}px)`)
            setMovementProgress(buffer/maxX)
        } else if(transitionState==='prev') {
            setPaused(false)
            setSpriteState(spriteState => {
                spriteState.isMoving = false
                return spriteState
            })
            setTransform(`translateX(${maxX - buffer}px)`)
            // setMovementProgress((maxX - buffer)/maxX)
        }
    }, [transitionState])

    useEffect(()=>{
        if (!maxX) return
        const handleMovementProgress = setInterval(()=>{
            const curX = getCurX()
            setMovementProgress(parseFloat(curX) / maxX)
        },10)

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
            <JumpWrapper>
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
            </JumpWrapper>
        </div>
    );
}
