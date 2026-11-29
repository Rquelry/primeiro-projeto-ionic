import {
  IonContent,
  IonHeader,
  IonPage,
  IonTitle,
  IonToolbar,
  IonCard,
  IonCardContent,
  IonCardHeader,
  IonCardSubtitle,
  IonCardTitle,
  IonAvatar,
} from "@ionic/react";
import profilePhoto from "../../me.jpg";
import "./Tab1.css";

const Tab1: React.FC = () => {
  return (
    <IonPage>
      <IonHeader>
        <IonToolbar>
          <IonTitle>Apresentação</IonTitle>
        </IonToolbar>
      </IonHeader>
      <IonContent className="portfolio-content" fullscreen>
        <IonHeader collapse="condense">
          <IonToolbar>
            <IonTitle size="large">Apresentação</IonTitle>
          </IonToolbar>
        </IonHeader>
        <IonCard className="portfolio-card">
          <IonCardHeader className="portfolio-card-header">
            <IonAvatar className="portfolio-avatar">
              <img src={profilePhoto} alt="Foto de Raquelry" />
            </IonAvatar>
            <IonCardTitle>Olá, eu sou Raquelry!</IonCardTitle>
            <IonCardSubtitle>Estudante de Engenharia de Software</IonCardSubtitle>
          </IonCardHeader>
          <IonCardContent>
            Sou estudante de Engenharia de Software. Atualmente, estou focando meus estudos na área de
            desenvolvimento de software front-end.
          </IonCardContent>
        </IonCard>
      </IonContent>
    </IonPage>
  );
};

export default Tab1;
