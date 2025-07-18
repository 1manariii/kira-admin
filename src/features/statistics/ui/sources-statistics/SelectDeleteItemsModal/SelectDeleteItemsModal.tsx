import { FC } from 'react';
import { Button } from 'shared/ui/form/button';
import { useMutation } from '@tanstack/react-query';
import { TrashIcon } from 'assets/search-bar-icons/TrashIcon';
import FeedService from 'shared/services/feed.service';
import { useAlertMessage } from 'shared/hooks';
import { useQueryClient } from '@tanstack/react-query';

import './SelectDeleteItemsModal.scss'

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
  selectDeleteProducts: number[];
  allProducts: boolean;
  onClickSelect: () => void;
  onClose: () => void;
}

const SelectDeleteItemsModal: FC<IProps> = ({
  isShow,
  selectDeleteProducts,
  allProducts,
  onClickSelect,
  onClose
}) => {
  const queryClient = useQueryClient();
  const count = selectDeleteProducts.length;
  const word = getPlural(count, ['товар', 'товара', 'товаров']);

  const { addAlertMessage } = useAlertMessage();

  const { mutateAsync: deleteProducts } = useMutation({
    mutationFn: (ids: number[]) => {
      return Promise.all(ids.map(id => FeedService.deleteOneProduct(id)));
    },
    onSuccess: () => {
      addAlertMessage(`Товары успешно удалены`, 'success');
      // ✅ Инвалидируем кэш, чтобы обновить список
      queryClient.invalidateQueries({ queryKey: ['all self product list'] });
      queryClient.invalidateQueries({ queryKey: ['self product search'] });
      onClose();
    },
    onError: (error, ids) => {
      addAlertMessage(`Ошибка при удалении товаров`, 'error');
      console.error('Ошибка при удалении:', error, 'IDs:', ids);
      onClose();
    }
  });

  const onDeleteProducts = async () => {
    if (!selectDeleteProducts.length) return;

    try {
      await deleteProducts(selectDeleteProducts);
    } catch (err) {
      addAlertMessage('Ошибка при удалении', 'error');
    }
  };

  if (!isShow) return null;

  return (
    <div className="selectitemsmodal__wrapper">
      <span>
        Выбрано {count} {word}
      </span>
      {!allProducts && (
        <Button onClick={onClickSelect} className="selectitemsmodal-allselect">
          Выбрать все
        </Button>
      )}
      <Button onClick={onDeleteProducts} className="selectitemsmodal-delete">
        <TrashIcon />
      </Button>
      <Button onClick={onClose} className="selectitemsmodal-close">
        ✕
      </Button>
    </div>
  );
};

export default SelectDeleteItemsModal;