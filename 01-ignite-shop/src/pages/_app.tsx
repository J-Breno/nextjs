import { globalStyles } from "../styles/global"
import logoImg from '../assets/logo.svg'
import { Container, Header } from "../styles/app"
import Image from 'next/image'

globalStyles()
export default function MyApp({ Component, pageProps }) {
    return (
        <Container>
            <Header>
                <Image src={logoImg} alt="" />
            </Header>
            <Component {...pageProps} />
        </Container>
    )
}