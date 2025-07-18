import { FC } from 'react';
import { Button } from 'shared/ui/form/button';
import { useMutation } from '@tanstack/react-query';
import { TrashIcon } from 'assets/search-bar-icons/TrashIcon';
import FeedService from 'shared/services/feed.service';
import { useAlertMessage } from 'shared/hooks';
import { useQueryClient } from '@tanstack/react-query';

import './SelectUpdateItemsModal.scss'
import { TFeed } from 'shared/services/types/feed.service';

// ✅ Переносим getPlural сюда или импортируем из общего хелпера
const getPlural = (count: number, words: [string, string, string]): string => {
  count = Math.abs(count) % 100;
  const last = count % 10;
  if (count > 10 && count < 20) return words[2];
  if (last > 1 && last < 5) return words[1];
  if (last === 1) return words[0];
  return words[2];
};

interface IProps {
  isShow: boolean;
  selectUpdateProducts: TFeed.UpdateShortProduct[];
  onClose: () => void;
}

const SelectUpdateItemsModal: FC<IProps> = ({
  isShow,
  selectUpdateProducts,
  onClose
}) => {
  const queryClient = useQueryClient();
  const count = selectUpdateProducts.length;
  const word = getPlural(count, ['товар', 'товара', 'товаров']);

  const { addAlertMessage } = useAlertMessage();

  const { mutateAsync: updateProducts } = useMutation({
    mutationFn: (products: TFeed.UpdateShortProduct[]) => {
      return FeedService.updateAllProducts(products);
    },
    onSuccess: () => {
      addAlertMessage(`Данные товаров успешно обновлены`, 'success');
      queryClient.invalidateQueries({ queryKey: ['all self product list'] });
      queryClient.invalidateQueries({ queryKey: ['self product search'] });
      onClose();
    },
    onError: (error) => {
      addAlertMessage(`Ошибка при обновлении товаров`, 'error');
      console.error('Ошибка при обновлении:', error);
      onClose();
    }
  });

  const onUpdateProducts = async () => {
    if (!selectUpdateProducts.length) return;

    try {
      await updateProducts(selectUpdateProducts); // ✅ Передаём массив объектов
    } catch (err) {
      addAlertMessage('Ошибка при обновлении', 'error');
    }
  };

  if (!isShow) return null;

  return (
    <div className="selectitemsupdatemodal__wrapper">
      <span>
        Изменен {count} {word}
      </span>
      <Button onClick={onUpdateProducts} className="selectitemsupdatemodal-delete">
        Сохранить изменения
      </Button>
      <Button onClick={onClose} className="selectitemsupdatemodal-close">
        Отменить
      </Button>
    </div>
  );
};

export default SelectUpdateItemsModal;