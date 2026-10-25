import { useEffect, useState } from 'react';
import { MainLayout } from '@/components/layout/MainLayout';
import { ParcelleCard } from '@/components/dashboard/ParcelleCard';
import { ParcelleForm } from '@/components/forms/ParcelleForm';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import { parcelles as initialParcelles, type Parcelle } from '@/data/mockData';
import { Plus, Search, Filter } from 'lucide-react';
import { createParcelle, fetchParcelles, updateParcelle } from '@/lib/agricultureApi';
import { toast } from 'sonner';
import { useI18n } from '@/i18n/I18nProvider';

const Parcelles = () => {
  const { t, formatNumber } = useI18n();
  const [parcellesList, setParcellesList] = useState<Parcelle[]>(initialParcelles);
  const [searchTerm, setSearchTerm] = useState('');
  const [filterCulture, setFilterCulture] = useState<string>('all');
  const [isFormOpen, setIsFormOpen] = useState(false);
  const [selectedParcelle, setSelectedParcelle] = useState<Parcelle | undefined>();

  useEffect(() => {
    let isMounted = true;

    const loadParcelles = async () => {
      try {
        const data = await fetchParcelles();
        if (isMounted) {
          setParcellesList(data.length > 0 ? data : initialParcelles);
        }
      } catch {
        if (isMounted) setParcellesList(initialParcelles);
      }
    };

    void loadParcelles();
    return () => {
      isMounted = false;
    };
  }, []);

  const filteredParcelles = parcellesList.filter((p) => {
    const matchesSearch =
      p.nom.toLowerCase().includes(searchTerm.toLowerCase()) ||
      p.localisation.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesCulture =
      filterCulture === 'all' || p.typeCulture === filterCulture;
    return matchesSearch && matchesCulture;
  });

  const handleSubmitParcelle = async (data: Partial<Parcelle>) => {
    try {
      if (selectedParcelle) {
        const updated = await updateParcelle(selectedParcelle.id, data);
        const merged = {
          ...selectedParcelle,
          ...data,
          id: String(updated?.id ?? selectedParcelle.id),
        } as Parcelle;

        setParcellesList((prev) =>
          prev.map((p) => (p.id === selectedParcelle.id ? merged : p))
        );
      } else {
        const created = await createParcelle(data);
        const newParcelle = {
          ...data,
          id: String(created?.id ?? `p${Date.now()}`),
          dateCreation: created?.date_creation
            ? created.date_creation.split('T')[0]
            : new Date().toISOString().split('T')[0],
        } as Parcelle;

        setParcellesList((prev) => [...prev, newParcelle]);
      }

      setSelectedParcelle(undefined);
      setIsFormOpen(false);
    } catch (error) {
      toast.error(
        error instanceof Error ? error.message : 'Erreur lors de l’enregistrement de la parcelle'
      );
    }
  };

  const handleEditParcelle = (parcelle: Parcelle) => {
    setSelectedParcelle(parcelle);
    setIsFormOpen(true);
  };

  const handleAddParcelle = () => {
    setSelectedParcelle(undefined);
    setIsFormOpen(true);
  };

  return (
    <MainLayout
      title="Parcelles"
      subtitle={`${formatNumber(parcellesList.length)} ${t('parcelles enregistrées')}`}
    >
      <div className="mb-6 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div className="flex flex-1 gap-3">
          <div className="relative flex-1 max-w-md">
            <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
            <Input
              placeholder={t('Rechercher une parcelle...')}
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="pl-9"
            />
          </div>

          <Select value={filterCulture} onValueChange={setFilterCulture}>
            <SelectTrigger className="w-[180px]">
              <Filter className="mr-2 h-4 w-4" />
              <SelectValue placeholder={t('Filtrer')} />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">{t('Toutes les cultures')}</SelectItem>
              <SelectItem value="maïs">{t('Maïs')}</SelectItem>
              <SelectItem value="blé">{t('Blé')}</SelectItem>
              <SelectItem value="tomates">{t('Tomates')}</SelectItem>
              <SelectItem value="pommes de terre">{t('Pommes de terre')}</SelectItem>
              <SelectItem value="riz">{t('Riz')}</SelectItem>
            </SelectContent>
          </Select>
        </div>

        <Button onClick={handleAddParcelle} className="gap-2">
          <Plus className="h-4 w-4" />
          {t('Ajouter une parcelle')}
        </Button>
      </div>

      {filteredParcelles.length > 0 ? (
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {filteredParcelles.map((parcelle) => (
            <ParcelleCard
              key={parcelle.id}
              parcelle={parcelle}
              onClick={() => handleEditParcelle(parcelle)}
            />
          ))}
        </div>
      ) : (
        <div className="flex flex-col items-center justify-center py-16 text-center">
          <div className="mb-4 rounded-full bg-muted p-4">
            <Search className="h-8 w-8 text-muted-foreground" />
          </div>
          <h3 className="mb-2 text-lg font-semibold text-foreground">
            {t('Aucune parcelle trouvée')}
          </h3>
          <p className="mb-4 text-sm text-muted-foreground">
            {t('Modifiez vos filtres ou ajoutez une nouvelle parcelle.')}
          </p>
          <Button onClick={handleAddParcelle} className="gap-2">
            <Plus className="h-4 w-4" />
            {t('Ajouter une parcelle')}
          </Button>
        </div>
      )}

      <ParcelleForm
        open={isFormOpen}
        onOpenChange={setIsFormOpen}
        parcelle={selectedParcelle}
        onSubmit={handleSubmitParcelle}
      />
    </MainLayout>
  );
};

export default Parcelles;
