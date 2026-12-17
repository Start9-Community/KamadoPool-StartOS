import { IMPOSSIBLE, VersionInfo } from '@start9labs/start-sdk'

export const current = VersionInfo.of({
  version: '0.2.9:4',
  releaseNotes: {
    en_US:
      "While Bitcoin is unavailable or needs an update, the Bitcoin RPC health check says so, and when Bitcoin's RPC fails it shows Bitcoin's error. The ZMQ Block Feed check reports notifications as flowing once the first one arrives, and turning off ZMQ Block Notifications in Configure applies to the stratum server too.",
    es_ES:
      'Mientras Bitcoin no está disponible o necesita una actualización, la comprobación de RPC de Bitcoin lo indica, y cuando falla el RPC de Bitcoin muestra el error de Bitcoin. La comprobación del canal de bloques ZMQ informa de que las notificaciones llegan en cuanto recibe la primera, y desactivar las notificaciones de bloques ZMQ en Configurar se aplica también al servidor stratum.',
    de_DE:
      'Solange Bitcoin nicht verfügbar ist oder ein Update braucht, meldet die Bitcoin-RPC-Prüfung das, und wenn der RPC von Bitcoin fehlschlägt, zeigt sie den Fehler von Bitcoin an. Die Prüfung des ZMQ-Block-Feeds meldet eingehende Benachrichtigungen, sobald die erste eintrifft, und das Ausschalten der ZMQ-Blockbenachrichtigungen unter Konfigurieren gilt auch für den Stratum-Server.',
    pl_PL:
      'Gdy Bitcoin jest niedostępny lub wymaga aktualizacji, kontrola RPC Bitcoina to zgłasza, a gdy RPC Bitcoina zawodzi, pokazuje błąd Bitcoina. Kontrola kanału bloków ZMQ zgłasza napływ powiadomień, gdy nadejdzie pierwsze, a wyłączenie powiadomień o blokach ZMQ w Konfiguracji dotyczy także serwera stratum.',
    fr_FR:
      "Tant que Bitcoin est indisponible ou doit être mis à jour, la vérification RPC Bitcoin l'indique, et quand le RPC de Bitcoin échoue elle affiche l'erreur de Bitcoin. La vérification du flux de blocs ZMQ signale que les notifications arrivent dès la première reçue, et désactiver les notifications de blocs ZMQ dans Configurer s'applique aussi au serveur stratum.",
  },
  migrations: {
    up: async ({ effects }) => {},
    down: IMPOSSIBLE,
  },
})
