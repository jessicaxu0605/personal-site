export default function Noise() {
    return (
        <>
            <div className="w-full h-full absolute" style={{
                filter: `url(#noiseFilter) brightness(0.4) contrast(1.2)`,
                mixBlendMode: `soft-light`,
                opacity: 0.5,
                pointerEvents: 'none',
            }}>
                <svg viewBox='0 0 500 500' preserveAspectRatio='none' xmlns='http://www.w3.org/2000/svg'
                     style={{display: 'none'}}>
                    <filter id='noiseFilter'>
                        <feTurbulence
                            type='fractalNoise'
                            baseFrequency='.75'
                            numOctaves='2'
                            stitchTiles='stitch'/>
                    </filter>
                </svg>
            </div>
            <div className="w-full h-full absolute" style={{
                // backdropFilter: `blur(10px)`,
                filter: `url(#noiseFilter) brightness(0.4) contrast(1.2)`,
                mixBlendMode: `darken`,
                opacity: 0.2,
                pointerEvents: 'none',
            }}>
                <svg viewBox='0 0 500 500' preserveAspectRatio='none' xmlns='http://www.w3.org/2000/svg'
                     style={{display: 'none'}}>
                    <filter id='noiseFilter'>
                        <feTurbulence
                            type='fractalNoise'
                            baseFrequency='.75'
                            numOctaves='2'
                            stitchTiles='stitch'/>
                    </filter>
                </svg>
            </div>
        </>
    )
}