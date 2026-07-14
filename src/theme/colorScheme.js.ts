type TColorScheme = {
    themeColor: string,
    backgroundDark: string,
    backgroundLight: string,
    ground: string,
    asphalt: string,
    roadSignGreen: string,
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
    asphalt: '#4C4744',
    roadSignGreen: '#22704C',
    textPrimary: '#6A4D35',
}

export const colorScheme = lightScheme