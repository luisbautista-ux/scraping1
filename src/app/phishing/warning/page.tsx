import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { ShieldAlert } from "lucide-react";

export default function PhishingWarningPage() {
  return (
    <div className="flex items-center justify-center min-h-screen bg-red-50">
      <Card className="w-full max-w-lg text-center border-red-500">
        <CardHeader>
          <div className="mx-auto bg-red-100 rounded-full p-4 w-fit">
            <ShieldAlert className="h-12 w-12 text-red-600" />
          </div>
          <CardTitle className="text-3xl font-bold text-red-800 mt-4">¡Alerta de Seguridad!</CardTitle>
          <CardDescription className="text-lg text-red-600">
            Esta fue una simulación de phishing.
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <p className="text-gray-700">
            Has hecho clic en un enlace de un correo electrónico de simulación y has introducido tus credenciales en una página de inicio de sesión falsa. En un ataque real, tus datos estarían ahora en manos de ciberdelincuentes.
          </p>
          <div className="text-left bg-gray-50 p-4 rounded-lg">
            <h3 className="font-bold text-gray-800">¿Qué puedes hacer para protegerte?</h3>
            <ul className="list-disc list-inside mt-2 text-gray-600 space-y-1">
              <li><strong>Verifica siempre la URL</strong> en la barra de direcciones de tu navegador antes de iniciar sesión.</li>
              <li>Busca el <strong>icono del candado</strong> (https) para asegurarte de que la conexión es segura.</li>
              <li>Desconfía de los correos electrónicos que te piden que inicies sesión con urgencia.</li>
              <li>Si dudas, no hagas clic. Contacta al departamento de TI a través de un canal oficial.</li>
            </ul>
          </div>
          <p className="text-sm text-gray-500 pt-4">
            Este ejercicio es para ayudarte a reconocer los intentos de phishing. No se ha comprometido ninguna información real.
          </p>
        </CardContent>
      </Card>
    </div>
  );
}
