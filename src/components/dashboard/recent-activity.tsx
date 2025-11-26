import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
  CardDescription,
} from '@/components/ui/card';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { recentActivities } from '@/lib/data';

export function RecentActivity() {
  return (
    <Card>
      <CardHeader>
        <CardTitle>Actividad Reciente</CardTitle>
        <CardDescription>Un registro de eventos de seguridad recientes.</CardDescription>
      </CardHeader>
      <CardContent className="grid gap-4">
        {recentActivities.slice(0,4).map((activity, index) => (
          <div className="flex items-center gap-4" key={index}>
            <Avatar className="h-9 w-9">
              <AvatarImage src={activity.user.avatar} alt="Avatar" />
              <AvatarFallback>{activity.user.name.slice(0, 2).toUpperCase()}</AvatarFallback>
            </Avatar>
            <div className="grid gap-1 text-sm">
              <p className="font-medium leading-none">
                <span className="font-semibold">{activity.user.name}</span> {activity.action}
              </p>
            </div>
          </div>
        ))}
      </CardContent>
    </Card>
  );
}
