import styles from "./styles.module.css";
import { Cards } from "../Cards";


import sdk from "../../assets/Slide2_icons/sdk.png";
import git from "../../assets/Slide2_icons/git.png";
import Highperformance from "../../assets/Slide1_icons/High-performance.png";
import cpu from "../../assets/Slide2_icons/cpu.png";
import exe from "../../assets/Slide2_icons/exe.png";



export function Slides2() {
  return (
    <div className={styles.container}>

      <h1>Requisitos e Dependências</h1>
      <p>
        Para começar com Flutter, o desenvolvedor precisa de poucas ferramentas
        básicas.
      </p>

      <div className={styles.cards}>
        <Cards title="Flutter SDK (com Dart)" className={styles.card}>
          <div className={styles.Content}>
            <p>
              É o pacote central do Flutter, que já vem com o Dart incluso.
              Fornece tudo necessário para desenvolver, testar e gerar aplicações completas.
            </p>
            <img src={sdk} alt="Flutter SDK" width="200" height="200"/>
          </div>
        </Cards>
        <Cards title="Git" className={styles.card}>
            <div className={styles.Content}>
              <p>
                É uma ferramenta de controle de versão usada para gerenciar o código
                do projeto. No Flutter, também é necessária para baixar dependências
                e pacotes externos.
              </p>
              <img src={git} alt="Git"width="200" height="200" />
            </div>
        </Cards>
      </div>

      <Cards title="Consumo de Recursos" className={styles.card}>
          <div className={styles.rowContent}>
            <div className={styles.data}>  
              <img src={Highperformance} alt="Highperformance" width="100" height="100"/>              
                <h3>50 - 150MB</h3>
                <p>Uso de RAM em repouso</p>
            </div>
            <div className={styles.data}>
              <img src={cpu} alt="CPU" width="100" height="100"/>              
                <h3>-5%</h3>
                <p>Uso de CPU em idle</p>
            </div>
            <div className={styles.data}>
                <img src={exe} alt="CPU" width="100" height="100"/>              
                <h3>10 – 50 MB</h3>
                <p>Tamanho médio do executável final<br/>Aplicação compilada como arquivo standalone</p>
            </div>
          </div>
        </Cards>
    </div>
  );
}
