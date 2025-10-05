import axios from 'axios';
import * as crypto from 'crypto';

// --- INTERFACES (Sin cambios) ---

interface CardPayload {
  number: string;
  expirationYear: string;
  expirationMonth: string;
  cvv: string;
}

interface BuyerPayload {
  documentNumber: string;
  firstName: string;
  lastName: string;
  phone: string;
  email: string;
}

interface PluxDirectPaymentPayload {
  card: CardPayload;
  buyer: BuyerPayload;
  currency: 'USD';
  baseAmount0: number;
  baseAmount12: number;
  installments: string;
  interests: string;
  description: string;
  shippingAddress: {
      country: string;
      city: string;
      street: string;
      number: string;
  };
  clientIp: string;
  idEstablecimiento: string;
}

// --- FUNCIONES DE CIFRADO (Sin cambios) ---

function createSymmetricKey(): Buffer {
  return crypto.randomBytes(32);
}

function encryptAES(text: string, key: Buffer): string {
  const cipher = crypto.createCipheriv('aes-256-ecb', key, null);
  let encrypted = cipher.update(text, 'utf8', 'base64');
  encrypted += cipher.final('base64');
  return encrypted;
}

function encryptRSA(dataToEncrypt: Buffer, publicKeyPem: string): string {
  const encryptedBuffer = crypto.publicEncrypt(
    {
      key: publicKeyPem,
      padding: crypto.constants.RSA_PKCS1_PADDING,
    },
    dataToEncrypt
  );
  return encryptedBuffer.toString('base64');
}

// --- FUNCIÓN PRINCIPAL DE PAGO (LÓGICA DE CIFRADO CORREGIDA) ---

export async function processDirectPayment(paymentData: PluxDirectPaymentPayload, credentials: { clientId: string; clientSecret: string; publicKey: string }) {
  
  // 1. Generar la clave simétrica RAW de 32 bytes
  const symmetricKeyBuffer = createSymmetricKey();

  // 2. Cifrar los datos de la tarjeta con la clave RAW (Buffer)
  const encryptedCard: CardPayload = {
    number: encryptAES(paymentData.card.number, symmetricKeyBuffer),
    expirationYear: encryptAES(paymentData.card.expirationYear, symmetricKeyBuffer),
    expirationMonth: encryptAES(paymentData.card.expirationMonth, symmetricKeyBuffer),
    cvv: encryptAES(paymentData.card.cvv, symmetricKeyBuffer),
  };

  // 3. *** CORRECCIÓN CLAVE ***
  //    Convertir la clave simétrica de 32 bytes a una cadena de texto hexadecimal de 64 caracteres.
  const symmetricKeyHex = symmetricKeyBuffer.toString('hex');

  // 4. Cifrar la CADENA HEXADECIMAL de la clave simétrica con la llave pública (RSA)
  const encryptedSymmetricKey = encryptRSA(Buffer.from(symmetricKeyHex), credentials.publicKey);
  
  // 5. Preparar la autenticación y la petición
  const apiUrl = 'https://apipre.pagoplux.com/intv1/credentials/paymentCardResource';
  const authString = `${credentials.clientId}:${credentials.clientSecret}`;
  const authHeader = `Basic ${Buffer.from(authString).toString('base64')}`;

  const requestBody = { ...paymentData, card: encryptedCard };

  console.log("🚀 Enviando petición de pago directo a Plux...");

  try {
    const response = await axios.post(apiUrl, requestBody, {
      headers: {
        'Content-Type': 'application/json',
        'Authorization': authHeader,
        'simetricKey': encryptedSymmetricKey,
      },
    });

    if (response.data.code === 0) {
      console.log("✅ ¡Pago procesado exitosamente!");
      console.log("Respuesta de Plux:", response.data.detail);
      return response.data;
    } else {
      console.error("❌ Pago fallido. Respuesta de Plux:");
      console.error(JSON.stringify(response.data, null, 2));
      throw new Error(response.data.description || 'Error desconocido de Plux');
    }
  } catch (error) {
    console.error("🔥 Error crítico al contactar la API de Plux:");
    if (axios.isAxiosError(error) && error.response) {
      console.error(JSON.stringify(error.response.data, null, 2));
    } else {
      console.error(error);
    }
    throw error;
  }
}

// --- EJEMPLO DE USO (Sin cambios) ---

async function main() {
  const myCredentials = {
    clientId: 'uj8Yic1a8MbQTdZ0W1yXk524QP',
    clientSecret: '7nG9a6srN5sOHHngRekJo1pkxS4cnxEVvc0xnsAVPfJmE8Kq',
    publicKey: `-----BEGIN PUBLIC KEY-----
MIIBIjANBgkqhkiG9w0BAQEFAAOCAQ8AMIIBCgKCAQEAzPIOjKgJn+h820Al48Z8
1lwIr9XF3x2IModBX+80LrUIoNo1w9aZxMvMuW54asfcnxISt3LDobQNLi0ond6o
cotWM3Vgu2B+Aq3q5ESlkHzrxsPG7ZgPpnNfEDj5w3Jd22V8B8Y+bByMLg/Azawv
7DirFeRbpKT8wbT+ysarhbhGrbChSWHgiIrd0UKyb7ZnNfrvc6xHbW5k77z2Afbm
u2+m9VV+Eci+2GfLBX6hJW8nG4PXmtzmsx1xC7S5IPGuSiupQepPId9PG5ghh38Q
OXONNcGggd0o07TiRcuSn6bL0vVWgeqUZnDTSF1EvG/CqzeZm/dAn7ephaXbkQ34
mwIDAQAB
-----END PUBLIC KEY-----`,
  };

  const idEstablecimientoBase64 = Buffer.from('921').toString('base64');
  
  const testCard = {
      number: '4540639936908783',
      expirationYear: '29',
      expirationMonth: '04',
      cvv: '123'
  };

  const paymentInfo: PluxDirectPaymentPayload = {
    card: testCard,
    buyer: {
      documentNumber: '1792236894001',
      firstName: 'Juan',
      lastName: 'Perez',
      phone: '+593999999999',
      email: 'cliente.prueba@email.com',
    },
    currency: 'USD',
    baseAmount0: 10.0,
    baseAmount12: 5.0,
    installments: '0',
    interests: '0',
    description: 'Pago con cifrado corregido',
    shippingAddress: {
        country: 'Ecuador',
        city: 'Quito',
        street: 'Av. Amazonas y Eloy Alfaro',
        number: '123'
    },
    clientIp: '192.168.1.100',
    idEstablecimiento: idEstablecimientoBase64,
  };

  await processDirectPayment(paymentInfo, myCredentials);
}

main().catch(() => console.log("Proceso de pago finalizado con errores."));