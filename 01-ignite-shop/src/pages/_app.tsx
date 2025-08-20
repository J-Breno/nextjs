import { globalStyles } from "../styles/global"

globalStyles()
export default function MyApp({ Component, pageProps }) {
    return <Component {...pageProps} />
}