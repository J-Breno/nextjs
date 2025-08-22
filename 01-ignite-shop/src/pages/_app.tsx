import { globalStyles } from "../styles/global"
import logoImg from '../assets/logo.svg'
import { Container, Header } from "../styles/app"

globalStyles()
export default function MyApp({ Component, pageProps }) {
    return (
        <Container>
            <Header>
                <img src={logoImg.src} alt="" />
            </Header>
            <Component {...pageProps} />
        </Container>
    )
}