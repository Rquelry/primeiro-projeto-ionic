import { IonContent, IonHeader, IonItem, IonLabel, IonList, IonPage, IonTitle, IonToolbar } from '@ionic/react';
import './Tab2.css';

const Tab2: React.FC = () => {
  return (
    <IonPage>
      <IonHeader>
        <IonToolbar>
          <IonTitle>Tab 2</IonTitle>
        </IonToolbar>
      </IonHeader>
      <IonContent fullscreen>
        <IonHeader collapse="condense">
          <IonToolbar>
            <IonTitle size="large">Tab 2</IonTitle>
          </IonToolbar>
        </IonHeader>
        <IonList>
          <IonItem>
            <IonLabel>Miguel</IonLabel>
          </IonItem>
          <IonItem>
            <IonLabel>Arthur</IonLabel>
          </IonItem>
          <IonItem>
            <IonLabel>Heitor</IonLabel>
          </IonItem>
          <IonItem>
            <IonLabel>Alice</IonLabel>
          </IonItem>
          <IonItem>
            <IonLabel>Helena</IonLabel>
          </IonItem>
          <IonItem>
            <IonLabel>Laura</IonLabel>
          </IonItem>
        </IonList>
      </IonContent>
    </IonPage>
  );
};

export default Tab2;
