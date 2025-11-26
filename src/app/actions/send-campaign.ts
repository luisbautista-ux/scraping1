'use server';

import * as z from 'zod';
import sgMail from '@sendgrid/mail';
import { emailTemplates } from '@/lib/data';

// Configura SendGrid
if (process.env.SENDGRID_API_KEY) {
  sgMail.setApiKey(process.env.SENDGRID_API_KEY);
} else {
  console.warn("La clave de API de SendGrid no está configurada. Los correos no se enviarán.");
}

const sendCampaignSchema = z.object({
  templateId: z.string(),
  targetEmails: z.string(),
});

export type SendCampaignInput = z.infer<typeof sendCampaignSchema>;

export async function sendCampaign(input: SendCampaignInput) {
  const validation = sendCampaignSchema.safeParse(input);
  if (!validation.success) {
    return { success: false, error: 'Datos de entrada inválidos.' };
  }

  if (!process.env.SENDGRID_API_KEY || !process.env.SENDGRID_FROM_EMAIL) {
     return { success: false, error: 'La configuración de SendGrid está incompleta. Revisa las variables de entorno.' };
  }

  const { templateId, targetEmails } = validation.data;

  const template = emailTemplates.find(t => t.id === templateId);
  if (!template) {
    return { success: false, error: 'Plantilla de correo no encontrada.' };
  }

  // Split emails by comma or newline and trim whitespace
  const targetUsers = targetEmails
    .split(/[,\\n]/)
    .map(email => email.trim())
    .filter(email => z.string().email().safeParse(email).success);
  
  if (targetUsers.length === 0) {
    return { success: false, error: 'No se encontraron correos electrónicos válidos para esta campaña.' };
  }

  const emailPromises = targetUsers.map(email => {
    // We use a generic greeting since we don't have user names
    // We can make the tracking link anonymous or use the email as the identifier
    const trackingId = Buffer.from(email).toString('base64');
    const msg = {
      to: email,
      from: {
        name: 'Soporte de TI',
        email: process.env.SENDGRID_FROM_EMAIL!,
      },
      subject: template.subject,
      html: `<p>Hola,</p><p>Este es un correo de simulación de phishing.</p><p>El contenido del correo iría aquí.</p><a href="http://localhost:9002/phishing/login?user=${trackingId}&campaign=camp_id">Haz clic aquí si te atreves</a>`,
    };
    return sgMail.send(msg);
  });

  try {
    await Promise.all(emailPromises);
    return { success: true, message: `Campaña enviada a ${targetUsers.length} correo(s).` };
  } catch (error) {
    console.error('Error al enviar correos con SendGrid:', error);
    return { success: false, error: 'Ocurrió un error al enviar los correos de la campaña.' };
  }
}
