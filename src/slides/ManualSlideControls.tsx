import {useContext} from "react";
import {controlContext} from "../ControlContext.tsx";
import {FaCaretLeft, FaCaretRight} from "react-icons/fa6";
import {colorScheme} from "../theme/colorScheme.js.ts";

export function NextButton() {
    const {transition} = useContext(controlContext)

    return(
        <div className='relative cursor-pointer' onClick={() => {transition('next')}}>
            <FaCaretRight size={75} color={colorScheme.themeColor} style={{ filter: 'drop-shadow(2px 2px 10px rgba(0, 0, 0, 0.5))' }}/>
        </div>
    )
}

export function PrevButton() {
    const {transition} = useContext(controlContext)

    return(
        <div className='relative cursor-pointer' onClick={() => {transition('prev')}}>
            <FaCaretLeft size={75} color={colorScheme.themeColor} style={{ filter: 'drop-shadow(2px 2px 10px rgba(0, 0, 0, 0.5))' }}/>
        </div>
    )
}
