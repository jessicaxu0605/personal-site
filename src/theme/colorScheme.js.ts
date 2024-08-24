type TColorScheme = {
    themeColor: string,
    backgroundDark: string,
    backgroundLight: string,
    ground: string,
    // foliage1: string,
    // foliage2: string,
    textPrimary: string,
    // textSecondary: string,
}

const lightScheme: TColorScheme = {
    themeColor: 'white',
    backgroundDark: '#ADCDD4',// '#c5dced',
    backgroundLight: '#ECE9E0',
    ground: '#ccbaa9',
    textPrimary: '#6A4D35',
}

export const colorScheme = lightScheme