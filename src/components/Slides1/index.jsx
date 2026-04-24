import styles from "./styles.module.css";
import { Cards } from "../Cards";

import flutterImage from "../../assets/Slide1_icons/flutter_vertical.svg";
import googleicon from "../../assets/Slide1_icons/google.png";
import opensource from "../../assets/Slide1_icons/browser.png";
import devices from "../../assets/Slide1_icons/device.png";
import thread from "../../assets/Slide1_icons/thread.png";
import responsive from "../../assets/Slide1_icons/responsive.png";
import Highproductive from "../../assets/Slide1_icons/High_productive.png";
import Dartlogo from "../../assets/Slide1_icons/Dart-logo.png";
import frontback from "../../assets/Slide1_icons/fb.png";
import poo from "../../assets/Slide1_icons/programming.png";
import skia from "../../assets/Slide1_icons/Skia_logo.svg";
import noWebView from "../../assets/Slide1_icons/cogwheel.png";
import noUI from "../../assets/Slide1_icons/broken-chain.png";
import Highperformance from "../../assets/Slide1_icons/High-performance.png";
import continuity from "../../assets/Slide1_icons/continuity.png";
import userExperience from "../../assets/Slide1_icons/user-experience.png";


export function Slides1() {
  return (
    <main className={styles.container}>
      <section className={styles.header}>
        <h1>Flutter</h1>
        <h2>Visão geral e fundamentos</h2>
      </section>

      <section className={styles.cards}>
        <Cards title="O que é">
          <ul>
            <li>
              <span>Framework UI do Google</span>
              <img src={googleicon} alt="Google" width="40" height="40" />
            </li>
            <li>
              <span>Código aberto (open source)</span>
              <img src={opensource} alt="Open Source" width="40" height="40" />
            </li>
            <li>
              <span>Foco em apps multiplataforma</span>
              <img src={devices} alt="Multiplataforma" width="40" height="40" />

            </li>
          </ul>

        </Cards>

        <Cards title="Propósito">
          <ul>
            <li>
              <span>Criar apps desktop, mobile e web</span>
              <img src={responsive} alt="Responsivo" width="40" height="40" />
            </li>
            <li>
              <span>Um único código para tudo</span>
              <img src={thread} alt="Thread" width="40" height="40" />
            </li>
            <li>
              <span>Alta produtividade no desenvolvimento</span>
              <img src={Highproductive} alt="Thread" width="40" height="40" />

            </li>
          </ul>

        </Cards>

        <Cards title="Linguagem">
          <ul>
            <li>
              <span>Usa Dart</span>
              <img src={Dartlogo} alt="Thread" width="40" height="40"/>
            </li>
            <li>
              <span>Frontend + Lógica juntos</span>
              <img src={frontback} alt="Thread" width="40" height="40" />
            </li>

            <li>
              <span>Linguagem orientada a objeto</span>
              <img src={poo} alt="Poo" width="40" height="40" />
            </li>
          </ul>
        </Cards>

        <Cards title="" className={styles.logoCard}>
          <a href="https://flutter.dev/" target="_blank" rel="noopener noreferrer">
            <img src={flutterImage} alt="Flutter"/>
          </a>
        </Cards>

        <Cards title="Arquitetura" className={styles.DoubleColumn}>
          <ul>
            <li>
              <span>Renderização própia (Skia)</span>
              <img src={skia} alt="Skia" width="80" height="80" />
            </li>
            <li>
              <span>Não usa WebView ou Chromiun</span>
              <img src={noWebView} alt="No WebView" width="40" height="40" />
            </li>
            <li>
              <span>UI independente do sistema</span>
              <img src={noUI} alt="Independent UI" width="40" height="40" />
            </li>
          </ul>
        </Cards>

        <Cards title="Objetivo" >
          <ul>
            <li>
              <span>Alta Performance</span>
              <img src={Highperformance} alt="High Performance" width="40" height="40" />
            </li>
            <li>
              <span>UI consistente</span>
              <img src={continuity} alt="Continuity" width="40" height="40" />
            </li>
            <li>
              <span>Experiencia próxima ao nativo</span>
              <img src={userExperience} alt="User Experience" width="40" height="40" />
            </li>
          </ul>
        </Cards>



      </section>
    </main>
  );
}
