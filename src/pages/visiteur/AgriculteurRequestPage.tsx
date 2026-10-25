import { useNavigate } from 'react-router-dom';
import { useAgriculteurRequest } from '@/hooks/useAgriculteurRequest';
import { useToast } from '@/hooks/use-toast';
import AgriculteurRequestForm from '@/components/agriculteur/AgriculteurRequestForm';
import { useI18n } from '@/i18n/I18nProvider';

const AgriculteurRequestPage = () => {
  const navigate = useNavigate();
  const { createRequest } = useAgriculteurRequest();
  const { toast } = useToast();
  const { t } = useI18n();

  const handleSubmit = async (data: any) => {
    try {
      await createRequest(data);
      toast({
        title: t("Demande envoyée avec succès"),
        description: t("Votre demande est en cours de validation par notre équipe"),
      });
      navigate('/visitor/dashboard');
    } catch (error: any) {
      throw error; // Le formulaire gérera l'affichage de l'erreur
    }
  };

  return <AgriculteurRequestForm onSubmit={handleSubmit} />;
};

export default AgriculteurRequestPage;
