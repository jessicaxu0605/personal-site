
type TPhotoFrameProps = {
    src: string,
    alt: string,
    height: number | string,
    width: number | string,
}
export default function PhotoFrame({src, alt, height, width}: TPhotoFrameProps) {
    return(
        <div className='bg-white p-5 drop-shadow-md shadow-black' style={{height: height, width: width}}>
            <img src={src} alt={alt}/>
        </div>
    )
}