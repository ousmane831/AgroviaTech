import { MainLayout } from '@/components/layout/MainLayout';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Switch } from '@/components/ui/switch';
import { Label } from '@/components/ui/label';
import { Separator } from '@/components/ui/separator';
import { 
  Database, 
  Bell, 
  Shield, 
  Smartphone, 
  Download,
  Info,
  Leaf
} from 'lucide-react';
import { toast } from 'sonner';
import { useI18n } from '@/i18n/I18nProvider';

/**
 * Page des paramètres
 * Configuration de l'application et informations sur le mode démo
 */
const Parametres = () => {
  const { t } = useI18n();
  const handleExportData = () => {
    toast.success(t('Données exportées avec succès (simulation)'));
  };

  return (
    <MainLayout
      title="Paramètres"
      subtitle="Configuration de votre application AgroviaTech"
    >
     

      <div className="grid gap-6 lg:grid-cols-2">
        {/* Configuration générale */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Database className="h-5 w-5" />
              {t('Données')}
            </CardTitle>
            <CardDescription>
              {t("Gestion des données de l'application")}
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="flex items-center justify-between">
              <div>
                <Label>{t('Mode hors-ligne')}</Label>
                <p className="text-xs text-muted-foreground">
                  {t('Stocker les données localement')}
                </p>
              </div>
              <Switch defaultChecked />
            </div>
            <Separator />
            <div className="flex items-center justify-between">
              <div>
                <Label>{t('Synchronisation auto')}</Label>
                <p className="text-xs text-muted-foreground">
                  {t('Synchroniser quand connecté')}
                </p>
              </div>
              <Switch defaultChecked />
            </div>
            <Separator />
            <Button variant="outline" className="w-full gap-2" onClick={handleExportData}>
              <Download className="h-4 w-4" />
              {t('Exporter les données')}
            </Button>
          </CardContent>
        </Card>

        {/* Notifications */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Bell className="h-5 w-5" />
              Notifications
            </CardTitle>
            <CardDescription>
              {t('Paramètres des alertes et notifications')}
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="flex items-center justify-between">
              <div>
                <Label>{t('Alertes irrigation')}</Label>
                <p className="text-xs text-muted-foreground">
                  {t('Notification quand irrigation nécessaire')}
                </p>
              </div>
              <Switch defaultChecked />
            </div>
            <Separator />
            <div className="flex items-center justify-between">
              <div>
                <Label>{t('Alertes maladies')}</Label>
                <p className="text-xs text-muted-foreground">
                  {t('Notification en cas de risque détecté')}
                </p>
              </div>
              <Switch defaultChecked />
            </div>
            <Separator />
            <div className="flex items-center justify-between">
              <div>
                <Label>{t('Alertes météo')}</Label>
                <p className="text-xs text-muted-foreground">
                  {t('Prévisions météo importantes')}
                </p>
              </div>
              <Switch defaultChecked />
            </div>
          </CardContent>
        </Card>

        {/* Sécurité */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Shield className="h-5 w-5" />
              {t('Sécurité')}
            </CardTitle>
            <CardDescription>
              {t('Paramètres de sécurité et confidentialité')}
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="flex items-center justify-between">
              <div>
                <Label>{t('Authentification')}</Label>
                <p className="text-xs text-muted-foreground">
                  {t('Connexion sécurisée activée')}
                </p>
              </div>
              <Badge variant="success">{t('Actif')}</Badge>
            </div>
            <Separator />
            <div className="flex items-center justify-between">
              <div>
                <Label>{t('Chiffrement des données')}</Label>
                <p className="text-xs text-muted-foreground">
                  {t('Protection des données sensibles')}
                </p>
              </div>
              <Badge variant="success">{t('Actif')}</Badge>
            </div>
          </CardContent>
        </Card>

        {/* Application mobile */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Smartphone className="h-5 w-5" />
              {t('Application Mobile')}
            </CardTitle>
            <CardDescription>
              {t('Accès mobile à AgroviaTech')}
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <p className="text-sm text-muted-foreground">
              {t("Cette application web est responsive et peut être utilisée sur mobile. Pour une expérience optimale, vous pouvez l'ajouter à votre écran d'accueil.")}
            </p>
            <div className="rounded-lg bg-muted p-3">
              <p className="text-xs text-muted-foreground">
                <strong>{t('Sur iOS :')}</strong> {t('Safari → Partager → Ajouter à l’écran d’accueil')}
              </p>
              <p className="mt-1 text-xs text-muted-foreground">
                <strong>{t('Sur Android :')}</strong> {t('Chrome → Menu → Ajouter à l’écran d’accueil')}
              </p>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* À propos */}
      <Card className="mt-6">
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Leaf className="h-5 w-5 text-primary" />
            {t("À propos d'AgroviaTech")}
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            <div>
              <p className="text-sm font-medium text-foreground">{t('Version')}</p>
              <p className="text-sm text-muted-foreground">{t('1.0.0 (Démo)')}</p>
            </div>
            <div>
              <p className="text-sm font-medium text-foreground">{t('Technologies')}</p>
              <p className="text-sm text-muted-foreground">React, TypeScript, Tailwind</p>
            </div>
            <div>
              <p className="text-sm font-medium text-foreground">{t('Backend')}</p>
              <p className="text-sm text-muted-foreground">{t('API REST (simulée)')}</p>
            </div>
            <div>
              <p className="text-sm font-medium text-foreground">{t('IA')}</p>
              <p className="text-sm text-muted-foreground">{t('Prédictions simulées')}</p>
            </div>
          </div>
          <Separator className="my-4" />
          <p className="text-xs text-muted-foreground">
            {t("AgroviaTech est une solution de gestion agricole intelligente conçue pour aider les agriculteurs à optimiser leurs rendements et réduire les pertes grâce à l'analyse de données et l'intelligence artificielle.")}
          </p>
        </CardContent>
      </Card>
    </MainLayout>
  );
};

export default Parametres;
