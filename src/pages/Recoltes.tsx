import { useEffect, useState } from 'react';
import { MainLayout } from '@/components/layout/MainLayout';
import { RecolteForm } from '@/components/forms/RecolteForm';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table';
import { recoltes as initialRecoltes, parcelles, type Recolte } from '@/data/mockData';
import { Plus, Edit, Trash2 } from 'lucide-react';
import { toast } from 'sonner';
import { createRecolte, deleteRecolte, fetchRecoltes, updateRecolte } from '@/lib/agricultureApi';
import { useI18n } from '@/i18n/I18nProvider';

const Recoltes = () => {
  const { t, formatDate: formatLocaleDate, formatNumber } = useI18n();
  const [recoltesList, setRecoltesList] = useState<Recolte[]>(initialRecoltes);
  const [isFormOpen, setIsFormOpen] = useState(false);
  const [selectedRecolte, setSelectedRecolte] = useState<Recolte | undefined>();

  useEffect(() => {
    let isMounted = true;

    const loadRecoltes = async () => {
      try {
        const data = await fetchRecoltes();
        if (isMounted) {
          setRecoltesList(data.length > 0 ? data : initialRecoltes);
        }
      } catch {
        if (isMounted) setRecoltesList(initialRecoltes);
      }
    };

    void loadRecoltes();
    return () => {
      isMounted = false;
    };
  }, []);

  const getParcelleName = (parcelleId: string) => {
    return parcelles.find((p) => p.id === parcelleId)?.nom || t('Parcelle inconnue');
  };

  const formatDate = (date: string) => {
    return formatLocaleDate(date, {
      day: 'numeric',
      month: 'long',
      year: 'numeric',
    });
  };

  const formatQuantity = (kg: number) => {
    if (kg >= 1000) {
      return `${formatNumber(kg / 1000, { minimumFractionDigits: 1, maximumFractionDigits: 1 })} T`;
    }
    return `${formatNumber(kg)} kg`;
  };

  const handleSubmitRecolte = async (data: Partial<Recolte>) => {
    try {
      if (selectedRecolte) {
        const updated = await updateRecolte(selectedRecolte.id, data);
        const merged = {
          ...selectedRecolte,
          ...data,
          id: String(updated?.id ?? selectedRecolte.id),
        } as Recolte;

        setRecoltesList((prev) =>
          prev.map((r) => (r.id === selectedRecolte.id ? merged : r))
        );
      } else {
        const created = await createRecolte(data);
        const newRecolte = {
          ...data,
          id: String(created?.id ?? `r${Date.now()}`),
          date: data.date || new Date().toISOString().split('T')[0],
          quantiteStockee: Number(data.quantiteStockee ?? 0),
          pertes: Number(data.pertes ?? 0),
        } as Recolte;

        setRecoltesList((prev) => [...prev, newRecolte]);
      }

      setSelectedRecolte(undefined);
      setIsFormOpen(false);
    } catch (error) {
      toast.error(
        error instanceof Error ? t(error.message) : t('Erreur lors de l’enregistrement de la récolte')
      );
    }
  };

  const handleDeleteRecolte = async (id: string) => {
    try {
      await deleteRecolte(id);
      setRecoltesList((prev) => prev.filter((r) => r.id !== id));
      toast.success(t('Récolte supprimée'));
    } catch (error) {
      toast.error(error instanceof Error ? t(error.message) : t('Erreur lors de la suppression'));
    }
  };

  const handleEditRecolte = (recolte: Recolte) => {
    setSelectedRecolte(recolte);
    setIsFormOpen(true);
  };

  const qualiteBadgeVariant = (qualite: string) => {
    switch (qualite) {
      case 'excellente':
        return 'success';
      case 'bonne':
        return 'info';
      case 'moyenne':
        return 'warning';
      case 'faible':
        return 'destructive';
      default:
        return 'secondary';
    }
  };

  const totaux = recoltesList.reduce(
    (acc, r) => ({
      recoltee: acc.recoltee + r.quantiteRecoltee,
      stockee: acc.stockee + r.quantiteStockee,
      pertes: acc.pertes + r.pertes,
    }),
    { recoltee: 0, stockee: 0, pertes: 0 }
  );

  return (
    <MainLayout
      title="Récoltes"
      subtitle={`${formatNumber(recoltesList.length)} ${t('récoltes enregistrées')}`}
    >
      <div className="mb-6 grid gap-4 sm:grid-cols-3">
        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium text-muted-foreground">
              {t('Total récolté')}
            </CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-2xl font-bold text-foreground">
              {formatQuantity(totaux.recoltee)}
            </p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium text-muted-foreground">
              {t('Total stocké')}
            </CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-2xl font-bold text-success">
              {formatQuantity(totaux.stockee)}
            </p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium text-muted-foreground">
              {t('Total pertes')}
            </CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-2xl font-bold text-destructive">
              {formatQuantity(totaux.pertes)}
            </p>
          </CardContent>
        </Card>
      </div>

      <div className="mb-4 flex justify-end">
        <Button
          onClick={() => {
            setSelectedRecolte(undefined);
            setIsFormOpen(true);
          }}
          className="gap-2"
        >
          <Plus className="h-4 w-4" />
          {t('Enregistrer une récolte')}
        </Button>
      </div>

      <Card>
        <CardContent className="p-0">
          <div className="overflow-x-auto">
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>{t('Date')}</TableHead>
                  <TableHead>{t('Parcelle')}</TableHead>
                  <TableHead className="text-right">{t('Récoltée')}</TableHead>
                  <TableHead className="text-right">{t('Stockée')}</TableHead>
                  <TableHead className="text-right">{t('Pertes')}</TableHead>
                  <TableHead>{t('Qualité')}</TableHead>
                  <TableHead className="text-right">{t('Actions')}</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {recoltesList.map((recolte) => (
                  <TableRow key={recolte.id}>
                    <TableCell className="font-medium">
                      {formatDate(recolte.date)}
                    </TableCell>
                    <TableCell>{getParcelleName(recolte.parcelleId)}</TableCell>
                    <TableCell className="text-right">
                      {formatQuantity(recolte.quantiteRecoltee)}
                    </TableCell>
                    <TableCell className="text-right text-success">
                      {formatQuantity(recolte.quantiteStockee)}
                    </TableCell>
                    <TableCell className="text-right text-destructive">
                      {formatQuantity(recolte.pertes)}
                    </TableCell>
                    <TableCell>
                      <Badge
                        variant={qualiteBadgeVariant(recolte.qualite) as any}
                        className="capitalize"
                      >
                        {t(recolte.qualite)}
                      </Badge>
                    </TableCell>
                    <TableCell className="text-right">
                      <div className="flex justify-end gap-1">
                        <Button
                          variant="ghost"
                          size="icon"
                          onClick={() => handleEditRecolte(recolte)}
                        >
                          <Edit className="h-4 w-4" />
                        </Button>
                        <Button
                          variant="ghost"
                          size="icon"
                          onClick={() => handleDeleteRecolte(recolte.id)}
                        >
                          <Trash2 className="h-4 w-4 text-destructive" />
                        </Button>
                      </div>
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </div>
        </CardContent>
      </Card>

      <RecolteForm
        open={isFormOpen}
        onOpenChange={setIsFormOpen}
        recolte={selectedRecolte}
        onSubmit={handleSubmitRecolte}
      />
    </MainLayout>
  );
};

export default Recoltes;
