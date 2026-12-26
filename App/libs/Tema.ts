import { useColorScheme } from "react-native"
import { MD3LightTheme, MD3DarkTheme, MD3Theme } from "react-native-paper"

const verdeBosque = "#1B5E20"
const verdeBosqueSuave = "#E8F5E9"
const rojoNavidad = "#B71C1C"
const dorado = "#B8860B"
const doradoSuave = "#FFF8E1"
const nieve = "#FAFAFA"
const nocheProfunda = "#121212"

export const temaclaro: MD3Theme = {
    ...MD3LightTheme,
    colors: {
        ...MD3LightTheme.colors,
        primary: verdeBosque,
        onPrimary: "#FFFFFF",
        primaryContainer: verdeBosqueSuave,
        onPrimaryContainer: verdeBosque,
        secondary: rojoNavidad,
        onSecondary: "#FFFFFF",
        secondaryContainer: "#FFCDD2",
        onSecondaryContainer: rojoNavidad,
        tertiary: dorado,
        onTertiary: "#FFFFFF",
        tertiaryContainer: doradoSuave,
        onTertiaryContainer: dorado,
        error: rojoNavidad,
        onError: "#FFFFFF",
        background: nieve,
        onBackground: "#1C1C1C",
        surface: nieve,
        onSurface: "#1C1C1C",
        surfaceVariant: verdeBosqueSuave,
        onSurfaceVariant: "#37474F",
        outline: "#78909C",
    },
}

export const temaoscuro: MD3Theme = {
    ...MD3DarkTheme,
    colors: {
        ...MD3DarkTheme.colors,
        primary: "#81C784",
        onPrimary: nocheProfunda,
        primaryContainer: "#2E7D32",
        onPrimaryContainer: "#C8E6C9",
        secondary: "#EF5350",
        onSecondary: nocheProfunda,
        secondaryContainer: "#B71C1C",
        onSecondaryContainer: "#FFCDD2",
        tertiary: "#FFD54F",
        onTertiary: nocheProfunda,
        tertiaryContainer: "#7C6F00",
        onTertiaryContainer: "#FFF8E1",
        error: "#CF6679",
        onError: nocheProfunda,
        background: nocheProfunda,
        onBackground: "#E0E0E0",
        surface: nocheProfunda,
        onSurface: "#E0E0E0",
        surfaceVariant: "#1B3A2A",
        onSurfaceVariant: "#B2DFC5",
        outline: "#546E7A",
    },
}

export function useTema(): MD3Theme {
    const tem = useColorScheme()

    return (tem == "light") ? temaclaro : temaoscuro
}