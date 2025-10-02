// Esto es necesario porque la suscripcion de nuevos mensajes
// expira cada cierto tiempo (normalmente 7 días).
// Este script verifica si la suscripción está por expirar
// y la renueva automáticamente.

import { google } from 'googleapis';
import { auth, getToken } from './gmail';
import { loadWatchState, saveWatchState } from './mail.storage';

const RENEWAL_THRESHOLD_HOURS = 24; // Renovar si faltan 24 horas o menos

async function renewWatchIfNeeded() {
  console.log('🕒 Comprobando estado de la vigilancia de Gmail...');

  const watchState = await loadWatchState();

  if (!watchState.expiration) {
    console.log('No hay una vigilancia activa. Activando...');
    await setupWatch();
    return;
  }

  const expirationTime = parseInt(watchState.expiration);
  const now = Date.now();
  const thresholdTime = now + (RENEWAL_THRESHOLD_HOURS * 60 * 60 * 1000);

  if (expirationTime < thresholdTime) {
    console.log(`⚠️ La vigilancia expira pronto (el ${new Date(expirationTime).toLocaleString()}). Renovando...`);
    await setupWatch();
  } else {
    console.log(`✅ La vigilancia está activa y es válida hasta el ${new Date(expirationTime).toLocaleString()}. No es necesario renovar.`);
  }
}

async function setupWatch() {
  await getToken()
  const gmail = google.gmail({ version: 'v1', auth });

  const topicName = `projects/operating-realm-473714-f8/topics/gmail-notifications`;

  try {
    const res = await gmail.users.watch({
      userId: 'me',
      requestBody: {
        topicName: topicName,
        labelIds: ['INBOX'],
      },
    });

    const newExpiration = res.data.expiration;
    if (newExpiration) {
      await saveWatchState(newExpiration);
      console.log(`✅ Vigilancia renovada con éxito. Nueva expiración: ${new Date(parseInt(newExpiration)).toLocaleString()}`);
    }

  } catch (error: any) {
    console.error('❌ Error al renovar la vigilancia:', error.message);
  }
}

renewWatchIfNeeded();
// Crear un cron job
// 0 0 * * * /ruta/a/tu/bun /ruta/a/tu/proyecto/renew-watch.ts