import { MainLayout } from '@/components/layout/MainLayout';
import { PredictionCard } from '@/components/dashboard/PredictionCard';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { predictions, parcelles, cultureIcons } from '@/data/mockData';
import { Brain, TrendingUp, AlertTriangle, Sparkles } from 'lucide-react';
import { useI18n } from '@/i18n/I18nProvider';

/**
 * Page des prédictions IA
 * Affiche les prédictions de rendement et recommandations générées par l'IA
 */
const Predictions = () => {
  const { t, formatNumber } = useI18n();
  // Calculer les moyennes
  const moyenneRendement =
    predictions.reduce((acc, p) => acc + p.rendementPrevu, 0) / predictions.length;
  const moyennePertes =
    predictions.reduce((acc, p) => acc + p.pertesEstimees, 0) / predictions.length;
  const moyenneConfiance =
    predictions.reduce((acc, p) => acc + p.confiance, 0) / predictions.length;

  // Obtenir toutes les recommandations uniques
  const toutesRecommandations = [
    ...new Set(predictions.flatMap((p) => p.recommandations)),
  ];

  return (
    <MainLayout
      title="Prédictions IA"
      subtitle="Analyses et recommandations basées sur l'intelligence artificielle"
    >
     

      {/* KPIs des prédictions */}
      <div className="mb-8 grid gap-4 sm:grid-cols-3">
        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="flex items-center gap-2 text-sm font-medium text-muted-foreground">
              <TrendingUp className="h-4 w-4" />
              {t('Rendement moyen prévu')}
            </CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-2xl font-bold text-foreground">
              {formatNumber(moyenneRendement, { maximumFractionDigits: 0 })} kg/ha
            </p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="flex items-center gap-2 text-sm font-medium text-muted-foreground">
              <AlertTriangle className="h-4 w-4" />
              {t('Pertes estimées moyennes')}
            </CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-2xl font-bold text-warning">
              {formatNumber(moyennePertes, { minimumFractionDigits: 1, maximumFractionDigits: 1 })}%
            </p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="flex items-center gap-2 text-sm font-medium text-muted-foreground">
              <Brain className="h-4 w-4" />
              {t('Confiance du modèle')}
            </CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-2xl font-bold text-info">
              {formatNumber(moyenneConfiance, { maximumFractionDigits: 0 })}%
            </p>
          </CardContent>
        </Card>
      </div>

      {/* Prédictions par parcelle */}
      <div className="mb-8">
        <h2 className="mb-4 text-lg font-semibold text-foreground">
          {t('Prédictions par parcelle')}
        </h2>
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {predictions.map((prediction) => (
            <PredictionCard key={prediction.parcelleId} prediction={prediction} />
          ))}
        </div>
      </div>

      {/* Recommandations globales */}
      <Card>
        <CardHeader>
          <CardTitle>{t('Recommandations globales')}</CardTitle>
          <CardDescription>
            {t("Actions suggérées par l'IA pour optimiser vos rendements")}
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="grid gap-3 sm:grid-cols-2">
            {toutesRecommandations.map((rec, index) => {
              // Trouver la parcelle associée
              const predWithRec = predictions.find((p) =>
                p.recommandations.includes(rec)
              );
              const parcelle = parcelles.find(
                (p) => p.id === predWithRec?.parcelleId
              );

              return (
                <div
                  key={index}
                  className="flex items-start gap-3 rounded-lg border bg-card p-3"
                >
                  <span className="text-lg">
                    {parcelle ? cultureIcons[parcelle.typeCulture] : '🌱'}
                  </span>
                  <div>
                    <p className="text-sm text-foreground">{rec}</p>
                    {parcelle && (
                      <p className="text-xs text-muted-foreground">
                        {parcelle.nom}
                      </p>
                    )}
                  </div>
                </div>
              );
            })}
          </div>
        </CardContent>
      </Card>
    </MainLayout>
  );
};

export default Predictions;
