'use server';

export async function captureCredentials(data: {
  user: string;
  campaign: string;
  email: string;
  password?: string;
}) {
  console.log('--- Credenciales Capturadas ---');
  console.log('Usuario (ID):', Buffer.from(data.user, 'base64').toString('ascii'));
  console.log('Campaña (ID):', data.campaign);
  console.log('Correo Electrónico:', data.email);
  console.log('Contraseña:', data.password);
  console.log('------------------------------');

  // En un escenario real, guardarías estos datos en una base de datos.
  // Por ejemplo, podrías tener una colección en Firestore llamada 'capturedCredentials'
  // y agregar un nuevo documento con esta información.
}
