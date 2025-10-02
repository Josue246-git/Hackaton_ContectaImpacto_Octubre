import { google } from 'googleapis';
import { loadCredentials, updateTokens, loadTokens, saveTokens, sanitizeCredentials, type OAuthTokens } from './mail.storage';

let credentials: Awaited<ReturnType<typeof loadCredentials>>;
let auth: InstanceType<typeof google.auth.OAuth2>;

async function initializeAuth() {
  if (auth) return auth;

  credentials = await loadCredentials();
  auth = new google.auth.OAuth2(
    credentials.web.client_id,
    credentials.web.client_secret,
    process.env.GMAIL_REDIRECT_URI || 'http://localhost:3000/mail/oauth2callback'
  );

  // Listener para guardar los tokens cuando se renuevan
  auth.on('tokens', async (tokens) => {
    await updateTokens(sanitizeCredentials(tokens));
    console.log('Tokens actualizados y guardados');
  });

  return auth;
}

export async function getAuth() {
  if (!auth) {
    await initializeAuth();
  }
  return auth;
}

const SCOPES = ['https://www.googleapis.com/auth/gmail.modify'];

export async function getAuthUrl() {
  const authInstance = await getAuth();
  return authInstance.generateAuthUrl({
    access_type: 'offline',
    prompt: 'consent',
    scope: SCOPES,
  });
}

export async function setupGmailWatch() {
  await getToken();
  const authInstance = await getAuth();
  const gmail = google.gmail({ version: 'v1', auth: authInstance });

  const projectId = process.env.GOOGLE_PROJECT_ID || 'operating-realm-473714-f8';
  const topicName = `projects/${projectId}/topics/gmail-notifications`;

  try {
    const res = await gmail.users.watch({
      userId: 'me',
      requestBody: {
        topicName,
        labelIds: ['INBOX'],
      },
    });

    console.log('✅ Vigilancia activada con éxito.');
    console.log('History ID:', res.data.historyId);
    console.log('Expiration:', new Date(parseInt(res.data.expiration!)).toLocaleString());

    return {
      historyId: res.data.historyId,
      expiration: res.data.expiration,
    };
  } catch (error: any) {
    console.error('❌ Error al activar la vigilancia:', error.message);
    throw error;
  }
}

export class CustomError extends Error {
  errorCode: string;
  constructor(message: string, errorCode: string) {
    super(message);
    this.errorCode = errorCode;
  }
}

export async function getToken() {
  const tokens = await loadTokens();

  if (!tokens) {
    throw new CustomError('No se encontraron tokens, por favor autenticar primero', 'TOKEN_NOT_FOUND');
  }

  const authInstance = await getAuth();
  authInstance.setCredentials(tokens);

  // Si el token ha expirado, intentar renovarlo automáticamente
  if (tokens.expiry_date && tokens.expiry_date < Date.now()) {
    console.log('⏰ Token expirado, renovando automáticamente...');

    if (!tokens.refresh_token) {
      throw new CustomError('No hay refresh_token disponible. Por favor, autenticate nuevamente', 'NO_REFRESH_TOKEN');
    }

    try {
      // Renovar el token usando el refresh_token
      const { credentials } = await authInstance.refreshAccessToken();
      console.log('✅ Token renovado exitosamente');

      // Guardar los nuevos tokens
      const sanitizedTokens = sanitizeCredentials(credentials) as OAuthTokens;
      await updateTokens(sanitizedTokens);

      return sanitizedTokens;
    } catch (error) {
      console.error('❌ Error al renovar el token:', error);
      throw new CustomError('Error al renovar el token. Por favor, autenticate nuevamente', 'TOKEN_REFRESH_ERROR');
    }
  }

  return tokens;
}

export async function saveToken(code: string) {
  try {
    const authInstance = await getAuth();
    const { tokens } = await authInstance.getToken(code);
    await saveTokens(sanitizeCredentials(tokens) as OAuthTokens);
    console.log('Token guardado');
    return tokens;
  } catch (error) {
    console.error('Error al obtener el token:', error);
    throw new CustomError('Error al obtener el token', 'TOKEN_ERROR');
  }
}

export async function readLabels() {
  await getToken();
  const authInstance = await getAuth();
  const gmail = google.gmail({ version: 'v1', auth: authInstance });
  const res = await gmail.users.labels.list({ userId: 'me' });
  console.log('Labels:', res.data.labels);
  return res.data.labels || [];
}

export async function findOrCreateLabel(labelName: string) {
  await getToken();
  const authInstance = await getAuth();
  const gmail = google.gmail({ version: 'v1', auth: authInstance });

  try {
    const existingLabels = await readLabels();

    const existingLabel = existingLabels.find(label => label.name === labelName);

    if (existingLabel) {
      console.log(`✅ La etiqueta "${labelName}" ya existe con ID: ${existingLabel.id}.`);
      return existingLabel;
    }

    console.log(`📝 La etiqueta "${labelName}" no existe. Creándola...`);
    const createRes = await gmail.users.labels.create({
      userId: 'me',
      requestBody: {
        name: labelName,
        labelListVisibility: 'labelShow',
        messageListVisibility: 'show',
      }
    });

    console.log(`✅ Etiqueta "${labelName}" creada con éxito con ID: ${createRes.data.id}.`);
    return createRes.data;

  } catch (error: any) {
    console.error(`❌ Error al buscar o crear la etiqueta "${labelName}":`, error.message);
    throw error;
  }
}

export async function readEmails(maxResults: number = 5) {
  await getToken();
  const authInstance = await getAuth();
  const gmail = google.gmail({ version: 'v1', auth: authInstance });

  try {
    const res = await gmail.users.messages.list({
      userId: 'me',
      maxResults,
    });

    if (!res.data.messages) {
      console.log('📭 No tienes correos nuevos.');
      return [];
    }

    console.log(`\n📧 Últimos ${res.data.messages.length} correos:`);
    const emails = [];

    for (const message of res.data.messages) {
      if (!message.id) continue;

      const msg = await gmail.users.messages.get({
        userId: 'me',
        id: message.id,
        format: 'metadata',
        metadataHeaders: ['From', 'Subject', 'Date'],
      });

      if (!msg.data.payload?.headers) continue;

      const headers = msg.data.payload.headers;
      const from = headers.find(h => h.name === 'From')?.value;
      const subject = headers.find(h => h.name === 'Subject')?.value;
      const date = headers.find(h => h.name === 'Date')?.value;

      const email = { from, subject, date, id: message.id };
      emails.push(email);

      console.log(`\n---------------------------------`);
      console.log(`De: ${from}`);
      console.log(`Asunto: ${subject}`);
      console.log(`Fecha: ${date}`);
    }

    return emails;
  } catch (error) {
    console.error('Error al leer los correos:', error);
    throw error;
  }
}

export async function sendMail(to: string, subject: string, textBody: string, htmlBody?: string) {
  await getToken();
  const authInstance = await getAuth();
  const gmail = google.gmail({ version: 'v1', auth: authInstance });

  let rawMessage: string;

  if (htmlBody) {
    const boundary = 'boundary_' + Math.random().toString(36).substring(2, 15);

    rawMessage = [
      `To: ${to}`,
      `Subject: ${subject}`,
      'MIME-Version: 1.0',
      `Content-Type: multipart/alternative; boundary="${boundary}"`,
      '',
      `--${boundary}`,
      'Content-Type: text/plain; charset="UTF-8"',
      'Content-Transfer-Encoding: 7bit',
      '',
      textBody,
      '',
      `--${boundary}`,
      'Content-Type: text/html; charset="UTF-8"',
      'Content-Transfer-Encoding: 7bit',
      '',
      htmlBody,
      '',
      `--${boundary}--`,
    ].join('\n');
  } else {
    rawMessage = [
      `To: ${to}`,
      'Content-Type: text/plain; charset="UTF-8"',
      'MIME-Version: 1.0',
      `Subject: ${subject}`,
      '',
      textBody,
    ].join('\n');
  }

  const encodedMessage = Buffer.from(rawMessage)
    .toString('base64')
    .replace(/\+/g, '-')
    .replace(/\//g, '_')
    .replace(/=+$/, '');

  try {
    const res = await gmail.users.messages.send({
      userId: 'me',
      requestBody: {
        raw: encodedMessage,
      },
    });
    console.log('✅ Correo enviado con ID:', res.data.id);
    return res.data.id;
  } catch (error) {
    console.error('❌ Error al enviar el correo:', error);
    throw error;
  }
}