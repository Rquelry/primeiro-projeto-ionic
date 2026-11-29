import { IonAvatar, IonContent, IonHeader, IonItem, IonLabel, IonList, IonPage, IonTitle, IonToolbar } from '@ionic/react';
import './Tab2.css';

const Tab2: React.FC = () => {
  return (
    <IonPage>
      <IonHeader>
        <IonToolbar>
          <IonTitle>Meus contatos</IonTitle>
        </IonToolbar>
      </IonHeader>
      <IonContent fullscreen>
        <IonHeader collapse="condense">
          <IonToolbar>
            <IonTitle size="large">Meus contatos</IonTitle>
          </IonToolbar>
        </IonHeader>
        <IonList>
          <IonItem>
            <IonAvatar slot="start" className="contact-avatar" aria-hidden="true">
              <span>M</span>
            </IonAvatar>
            <IonLabel>Miguel</IonLabel>
          </IonItem>
          <IonItem>
            <IonAvatar slot="start" className="contact-avatar" aria-hidden="true">
              <span>A</span>
            </IonAvatar>
            <IonLabel>Arthur</IonLabel>
          </IonItem>
          <IonItem>
            <IonAvatar slot="start" className="contact-avatar" aria-hidden="true">
              <span>H</span>
            </IonAvatar>
            <IonLabel>Heitor</IonLabel>
          </IonItem>
          <IonItem>
            <IonAvatar slot="start" className="contact-avatar" aria-hidden="true">
              <span>A</span>
            </IonAvatar>
            <IonLabel>Alice</IonLabel>
          </IonItem>
          <IonItem>
            <IonAvatar slot="start" className="contact-avatar" aria-hidden="true">
              <span>H</span>
            </IonAvatar>
            <IonLabel>Helena</IonLabel>
          </IonItem>
          <IonItem>
            <IonAvatar slot="start" className="contact-avatar" aria-hidden="true">
              <span>L</span>
            </IonAvatar>
            <IonLabel>Laura</IonLabel>
          </IonItem>
        </IonList>
      </IonContent>
    </IonPage>
  );
};

export default Tab2;
